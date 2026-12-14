import { computed, DestroyRef, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { Dispatcher } from '@ngrx/signals/events';
import {
  BehaviorSubject,
  filter,
  map,
  merge,
  type Observable,
  scan,
  startWith,
  Subject,
} from 'rxjs';

import { CatalogToken, sceneTools } from '@dotln-angular/catalog';
import { BasePaths } from '@dotln-angular/core';
import { scenePageEvents } from '@dotln-angular/events';
import type { Tool, ToolId, TransformKind } from '@dotln-angular/models';
import { encodeExport, parseExport, SceneStore } from '@dotln-angular/scene-data-access';
import type {
  Composition,
  CompositionStep,
  Errand,
  FieldKind,
  PreviewArrow,
  PropKind,
  SceneFrame,
  SceneMetrics,
  SceneRun,
  SlotAssignment,
  StepPreview,
  UnitId,
  Vec2,
} from '@dotln-angular/scene-engine';
import {
  advanceRun,
  applyDueSteps,
  applyToRun,
  assignmentOf,
  fieldDefaults,
  frameOf,
  isAtRest,
  isFieldKind,
  isSafeStep,
  measure,
  nextShapeNumber,
  objectiveKind,
  previewStep,
  propKinds,
  refusalOf,
  resolveShapeNumbers,
  routesOf,
  runTrial,
  squadOf,
  startRun,
  unitsFollowingNothing,
  visibleRun,
} from '@dotln-angular/scene-engine';

import { SceneClock } from '../clock/scene-clock';
import { coachStep } from '../mappers/coach-step';
import { mapField, mapNoRoute, shapeParams } from '../mappers/field-mapper';
import { readFireSettings } from '../mappers/fire-settings';
import { visibleHit } from '../mappers/floating-labels/floating-labels';
import { fieldRegions, mapRowViews, positionBucket } from '../mappers/frame-mapper';
import { mapInspector, readRoute } from '../mappers/inspector-mapper';
import { mapLog } from '../mappers/log-mapper';
import {
  type InstrumentLabels,
  mapFormation,
  mapInstruments,
  mapTrial,
} from '../mappers/metric-mapper';
import { mapRailGroups } from '../mappers/rail-mapper';
import {
  arriveToolId,
  defaultParams,
  isPathTool,
  isRunnable,
  isTypedTool,
  mapToolToStep,
  type SceneTool,
  selectionProblem,
} from '../mappers/tool-mapper';
import {
  SceneDefinitionToken,
  SceneDemosToken,
  SceneReducedMotionToken,
  SceneSeedSourceToken,
} from '../models/scene-tokens';
import type {
  FieldToolId,
  GeometryValue,
  InstrumentId,
  LabelSet,
  SceneNotice,
  SceneViewModel,
  UnitRow,
} from '../models/scene-view-model';
import type { SceneUnitStyle } from '../renderers/scene-renderer';
import { TextSceneRenderer } from '../renderers/text-scene-renderer';
import { MetricHistory } from './metric-history';
import { sceneLabels } from './scene-labels';
import { SceneLayers } from './scene-layers';
import { sceneShelf } from './scene-shelf';

/** One change to the run, folded in turn with the clock's ticks. */
type RunCommand = (run: SceneRun) => SceneRun;

/** What the page shows of one moment, published in a single signal write. */
interface SceneSample {
  readonly run: SceneRun;
  readonly frame: SceneFrame;
  readonly metrics: SceneMetrics;
  readonly rows: readonly UnitRow[];
  readonly refusal: SceneRun['refusal'];
  readonly points: Readonly<Record<InstrumentId, string>>;
}

/** The tool last applied, the units it went on and how it was set. */
interface LiveTool {
  readonly toolId: string;
  readonly selection: readonly UnitId[];
  readonly params: Readonly<Record<string, number>>;
}

// The page is read rather than watched, so ten updates a second are plenty; the painter still
// shows every frame.
const framesPerSample = 6;
const trialFrames = 600;
const trialSampleEvery = 10;
const sceneWork = 'aifg';
const noArrows: readonly PreviewArrow[] = [];
const noSlots: readonly SlotAssignment[] = [];

const round = (value: number) => Math.round(value * 10) / 10;

// One past the highest in the list, which may have gaps where a composition could not be read.
const nextCompositionId = (compositions: readonly Composition[]) => {
  const taken = compositions.map(({ id }) => Number(/\d+$/.exec(id)?.[0] ?? 0));
  return `composition-${Math.max(0, ...taken) + 1}`;
};

const sameUnits = (a: readonly UnitId[], b: readonly UnitId[]) =>
  a.length === b.length && a.every((id, index) => id === b[index]);

@Injectable()
export class SceneFacade {
  readonly display = inject(SceneLayers);
  readonly layers = computed(() => this.display.layersFor(this.sceneId()));
  readonly #store = inject(SceneStore);
  readonly #dispatcher = inject(Dispatcher);
  readonly #catalog = inject(CatalogToken);
  readonly #router = inject(Router);
  readonly #clock = inject(SceneClock);
  readonly #home = inject(SceneDefinitionToken);
  readonly #demos = inject(SceneDemosToken);
  readonly #baseDefinition = signal(this.#home);
  readonly sceneId = computed(() => this.#baseDefinition().id);
  readonly #sceneNotice = signal<SceneNotice | null>(null);
  readonly #reducedMotion = inject(SceneReducedMotionToken);
  readonly #nextSeed = inject(SceneSeedSourceToken);
  readonly #labels = sceneLabels();
  readonly needNames = this.#labels.needs;
  readonly shelf = sceneShelf(this.#home, this.#demos);

  readonly #commands = new Subject<RunCommand>();
  readonly #history = new MetricHistory();
  readonly #text = new TextSceneRenderer();
  readonly #run = new BehaviorSubject<SceneRun>(startRun(this.#home));
  #emissions = 0;
  #pausedAtRest = false;

  readonly #seed = signal(this.#home.seed);
  readonly #definition = computed(() => ({ ...this.#baseDefinition(), seed: this.#seed() }));
  readonly #feel = signal(false);
  readonly #selection = signal<readonly UnitId[]>([]);
  readonly #catalogStatus = signal<'loading' | 'ready' | 'failed'>('loading');
  readonly #tools = signal<readonly SceneTool[]>([]);
  readonly #chosenId = signal<ToolId | null>(null);
  readonly #params = signal<Readonly<Record<string, number>>>({});
  readonly #pathEdited = signal(false);
  readonly #lastApplied = signal<LiveTool | null>(null);
  readonly #requestNotice = signal<SceneNotice | null>(null);
  readonly #saveSinceNavigation = signal(false);
  readonly #importFailed = signal(false);
  readonly #playing = signal(false);
  readonly #labelSet = signal<LabelSet>('lifecycle');
  readonly #keyboard = signal(false);
  readonly #exported = signal<string | null>(null);
  readonly #ghostFrames = signal<readonly SceneFrame[]>([]);
  readonly #fieldTool = signal<FieldToolId>('select');
  readonly #showSearch = signal(false);
  readonly #sample = signal<SceneSample>(this.#capture());

  // The URL this page was reached by: `?tool=` chooses a tool. Read from the router because this
  // facade outlives the routed component.
  readonly #query = toSignal(
    this.#router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.#router.parseUrl(this.#router.url).queryParamMap),
    ),
    { requireSync: true },
  );

  /** Every state the run passes through, for painting directly, outside change detection. */
  readonly frames$: Observable<SceneFrame> = this.#run.pipe(
    map(({ simulation }) => frameOf(simulation)),
  );

  readonly #chosenTool = computed(
    () => this.#tools().find((tool) => tool.id === this.#chosenId()) ?? null,
  );

  // Fire and Projectile share this setting on each piece. A mixed selection keeps
  // its individual values until the player moves the speed control.
  readonly #shotSpeed = computed(() => {
    const kind = this.#chosenTool()?.faces.transform.kind;
    if (kind !== 'combat.fire' && kind !== 'combat.projectile') return null;
    const selected = new Set(this.#selection());
    const pieces = this.#sample().run.simulation.units.filter(
      (unit) => !unit.down && selected.has(unit.id),
    );
    const speeds = new Set(pieces.map(({ launcher }) => launcher.speed));
    const assisted = pieces.filter(({ launcher }) => launcher.aim !== 'plain').length;
    return {
      common: speeds.size === 1 ? pieces[0].launcher.speed : undefined,
      mixed: speeds.size > 1 && this.#params()['bullet-speed'] === undefined,
      mode: assisted === 0 ? 'plain' : assisted === pieces.length ? 'assisted' : 'both',
    } as const;
  });

  readonly #fireSettings = computed(() => {
    const tool = this.#chosenTool();
    if (tool?.faces.transform.kind !== 'combat.fire') return null;
    const state = applyDueSteps(this.#sample().run).simulation;
    return readFireSettings(tool, state.units, this.#selection(), this.#params(), state.tick);
  });

  readonly #currentParams = computed(() => {
    const fire = this.#fireSettings();
    if (fire) return fire.params;
    const params = this.#params();
    const common = this.#shotSpeed()?.common;
    return common !== undefined && params['bullet-speed'] === undefined
      ? { ...params, 'bullet-speed': common }
      : params;
  });

  readonly #live = computed(() => {
    const applied = this.#lastApplied();
    return (
      applied !== null &&
      applied.toolId === this.#chosenId() &&
      sameUnits(applied.selection, this.#selection())
    );
  });

  readonly #unitStyles = computed<readonly SceneUnitStyle[]>(() => {
    const set = this.#labelSet();
    return this.#baseDefinition().units.map((unit) => ({
      id: unit.id,
      label: unit.labels[set] ?? unit.id,
      role: unit.labels[set] ?? 'executor',
    }));
  });

  // The step Apply would make, which takes its frame only when it is made.
  readonly #pendingStep = computed<CompositionStep | null>(() => {
    const tool = this.#chosenTool();
    const selection = this.#selection();
    if (tool === null || selectionProblem(tool, selection.length) !== null) return null;
    return mapToolToStep(tool, this.#currentParams(), selection, 0);
  });

  readonly #preview = computed<StepPreview | null>(() => {
    const step = this.#pendingStep();
    return step === null ? null : previewStep(this.#sample().run.simulation, step);
  });

  // A preview's arrows and figures would trail behind units on the move.
  readonly #shownPreview = computed(() => (this.#playing() ? null : this.#preview()));

  readonly #slots = computed(() =>
    this.#live()
      ? assignmentOf(this.#sample().run.simulation, this.#selection())
      : this.#chosenTool()?.faces.transform.kind.startsWith('formation.')
        ? (this.#preview()?.assignment ?? noSlots)
        : noSlots,
  );

  readonly #objectiveSet = computed(() => this.#sample().frame.objective !== null);

  readonly #rail = computed(() =>
    mapRailGroups({
      tools: this.#tools(),
      chosenId: this.#chosenId(),
      params: this.#params(),
      groupLabel: (group) => this.#labels.rail[group](),
      patternLabel: (name) => this.#choiceLabel(name),
    }),
  );

  // A replay can give units routes even while the inspector's Apply button is unarmed.
  // Both the heading and the field overlay describe the same search.
  readonly #routes = computed(() => {
    const tool = this.#chosenTool();
    if (tool === null || !isPathTool(tool)) return null;

    const current = routesOf(this.#sample().run.simulation, this.#selection());
    if (this.#playing() || (current.length > 0 && !this.#pathEdited()))
      return { live: current.length > 0, readings: current };

    return { live: false, readings: this.#shownPreview()?.routes ?? [] };
  });

  readonly #inspector = computed(() => {
    const tool = this.#chosenTool();
    if (tool === null) return null;
    const transforms: Partial<Record<TransformKind, () => string>> = this.#labels.transforms;
    const words: Partial<Record<string, () => string>> = this.#labels.paramWords;
    const transform = tool.faces.transform;
    const descriptions = this.#labels.combatDefinitions;
    const speed = this.#shotSpeed();
    const pending = this.#pendingStep();
    let definition = tool.definition;
    if (transform.kind === 'combat.aim') {
      definition = transform.params.some(({ name }) => name === 'iterations')
        ? descriptions.repeat()
        : descriptions.single();
    } else if (transform.kind === 'combat.fire' || transform.kind === 'combat.projectile') {
      definition = descriptions[transform.kind]();
    }
    return mapInspector({
      tool,
      definition,
      params: this.#currentParams(),
      mixedSpeed: speed?.mixed,
      mixed: this.#fireSettings()?.mixed,
      cueTempo: speed !== null && speed.mode !== 'plain',
      selectionCount: this.#selection().length,
      objectiveSet: this.#objectiveSet(),
      preview: this.#shownPreview(),
      refusal: pending ? refusalOf(this.#sample().run.simulation, pending) : null,
      slots: this.#slots(),
      slotsLive: this.#live(),
      units: this.#sample().frame.units,
      styles: this.#unitStyles(),
      routes: this.#routes(),
      transformLabel: (kind) => transforms[kind]?.() ?? kind,
      faceLabel:
        transform.kind.startsWith('combat.') || transform.kind.startsWith('mind.')
          ? (token) => {
              const labels: Partial<Record<string, () => string>> = this.#labels.faceWords;
              return labels[token]?.();
            }
          : undefined,
      choiceLabel: (name) => this.#choiceLabel(name),
      paramWords: (name) => {
        if (speed && speed.mode !== 'plain') {
          if (name === 'bullet-speed')
            return speed.mode === 'assisted' ? this.#labels.tempo() : this.#labels.speedAndTempo();
          if (name === 'field units per second')
            return speed.mode === 'assisted'
              ? this.#labels.tempoUnit()
              : this.#labels.speedAndTempoUnit();
        }
        return words[name]?.();
      },
    });
  });

  readonly #log = computed(() =>
    mapLog({
      steps: this.#store.steps(),
      compositions: this.#store.compositionsFor(this.sceneId()),
      forkIndex: this.#store.forkIndex(),
      kept: this.#store.keptTrials().length,
      exported: this.#exported(),
      titleOf: (step) => this.#titleOf(step),
    }),
  );

  readonly #ghost = computed(() => (this.#store.trial() === null ? [] : this.#ghostFrames()));

  readonly #rowWords = {
    trip: ({ prop, need, rule }: Errand) => ({
      prop: this.#labels.props[prop.kind](),
      need: this.#labels.needs[need](),
      reason: this.#labels.reasons[rule](),
    }),
    position: (bucket: UnitRow['position']) => this.#labels.positions[bucket](),
    speed: (bucket: UnitRow['speed']) => this.#labels.speeds[bucket](),
    activity: (activity: UnitRow['activity']) => this.#labels.activities[activity](),
    route: (state: NonNullable<UnitRow['route']>) => this.#labels.routes[state](),
  };

  readonly #instrumentLabels = computed<InstrumentLabels>(() => {
    const { instruments, instrumentUnits, unknown } = this.#labels;
    return {
      name: (id) => instruments[id](),
      unit: (id) => instrumentUnits[id](),
      unknown: unknown(),
    };
  });

  readonly vm = computed<SceneViewModel>(() => {
    const sample = this.#sample();
    const selection = this.#selection();
    const steps = this.#store.steps();
    const playing = this.#playing();
    const { frameNo, objective, field, units } = sample.frame;
    const instrumentLabels = this.#instrumentLabels();
    const trial = this.#store.trial();
    const showSearch = this.#showSearch();
    return {
      reducedMotion: this.#reducedMotion,
      inFlight: sample.frame.bullets.length,
      sparks: sample.frame.impacts.filter((impact) => impact.unitId !== null).length,
      marks: sample.frame.impacts.filter((impact) => impact.unitId === null).length,
      rail: { status: this.#catalogStatus(), groups: this.#rail() },
      field: mapField(sample.frame, this.#fieldTool(), (name) => this.#labels.shapeValues[name]()),
      showSearch,
      search: showSearch ? (readRoute(this.#routes()?.readings ?? [])?.route.search ?? null) : null,
      noRoute: mapNoRoute(sample.frame, this.#unitStyles()),
      inspector: this.#inspector(),
      formation: mapFormation(sample.metrics, instrumentLabels.unknown),
      awaitingRun: this.#reducedMotion && !playing && steps.some((step) => step.at === frameNo),
      live: this.#live(),
      refusal: sample.refusal,
      notice: this.#notice(),
      instruments: mapInstruments(sample.metrics, sample.points, instrumentLabels),
      transport: {
        seed: this.#seed(),
        frameNo,
        playing,
        feel: this.#feel(),
        selected: selection.length,
        units: units.length,
        labelSet: this.#labelSet(),
        canSave: steps.length > 0,
        canCompare: this.#splitIndex() >= 0,
      },
      rows: mapRowViews(sample.rows, this.#unitStyles(), this.#rowWords),
      textLayerOpen: this.#reducedMotion || this.#keyboard(),
      objective:
        objective === null ? null : this.#labels.positions[positionBucket(objective, field)](),
      objectiveRegions: fieldRegions(field).map(({ bucket, point }) => ({
        id: bucket,
        label: this.#labels.positions[bucket](),
        point,
      })),
      note: this.#store.note(),
      coach:
        this.#fieldTool() === 'select'
          ? coachStep({
              selected: selection.length,
              toolChosen: this.#chosenId() !== null,
              steps,
              objectiveSet: objective !== null,
              compared: trial !== null || this.#store.keptTrials().length > 0,
            })
          : this.#fieldTool(),
      selection,
      arrows: this.#shownPreview()?.arrows ?? noArrows,
      ghostFrames: this.#ghost(),
      unitStyles: this.#unitStyles(),
      log: this.#log(),
      trial: trial === null ? null : mapTrial(trial, instrumentLabels),
    };
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    const ticks = this.#clock.ticks$.pipe(
      map(
        (steps): RunCommand =>
          (run) =>
            advanceRun(run, steps),
      ),
    );
    merge(ticks, this.#commands)
      .pipe(
        scan((run, command) => visibleRun(command(run)), this.#run.value),
        takeUntilDestroyed(destroyRef),
      )
      .subscribe((run) => this.#receive(run));
    destroyRef.onDestroy(() => this.#clock.pause());

    effect(() => {
      const requested = this.#query().get('scene');
      untracked(() => {
        const path = this.#router.url.split('?')[0];
        if (path !== '/' && path !== `/${BasePaths.Scene}` && path !== '') return;
        const id = requested ?? this.#home.id;
        const known = id === this.#home.id || this.#demos.some((demo) => demo.definition.id === id);
        const resolved = known ? id : this.#home.id;
        this.#importFailed.set(false);
        this.#saveSinceNavigation.set(false);
        if (this.sceneId() !== resolved) this.#switchScene(resolved);
        this.#sceneNotice.set(known ? null : { code: 'unknown-scene', id });
      });
    });

    // A tool named in the URL is honoured on every arrival, once the list it comes from is here.
    effect(() => {
      const requested = this.#query().get('tool');
      const ready = this.#catalogStatus() === 'ready';
      untracked(() => {
        if (requested === null) this.#requestNotice.set(null);
        else if (ready) void this.#honourRequest(requested);
      });
    });

    // A layer can reveal a retained hit after the clock stopped itself. A deliberate pause stays held.
    effect(() => {
      const numbers = this.display.numbers();
      const options = this.display.options();
      untracked(() => {
        const state = this.#run.value.simulation;
        if (
          numbers &&
          this.#pausedAtRest &&
          !this.#reducedMotion &&
          state.events.some((event) => visibleHit(event, state.tick, options))
        )
          this.play();
      });
    });
    void this.#loadTools();
  }

  /** The painter takes every fold through `frames$`; the page takes a sample of them. */
  #receive(run: SceneRun) {
    this.#run.next(run);
    this.#history.record(measure(run.simulation, untracked(this.#selection)));
    this.#emissions += 1;
    const playing = untracked(this.#playing);
    const labelsRemain =
      this.display.numbers() &&
      run.simulation.events.some((event) =>
        visibleHit(event, run.simulation.tick, this.display.options()),
      );
    if (playing && run.scheduled.length === 0 && !labelsRemain && isAtRest(run.simulation)) {
      this.pause();
      this.#pausedAtRest = true;
    } else if (!playing || this.#emissions % framesPerSample === 0) this.#publish();
  }

  #capture(): SceneSample {
    const { simulation, refusal } = this.#run.value;
    const selection = untracked(this.#selection);
    const frame = frameOf(simulation);
    this.#text.draw(frame, selection);
    return {
      run: this.#run.value,
      frame,
      metrics: measure(simulation, selection),
      rows: this.#text.rows,
      refusal,
      points: this.#history.points(),
    };
  }

  #publish() {
    this.#sample.set(this.#capture());
  }

  async #loadTools() {
    this.#catalogStatus.set('loading');
    try {
      const rows = await this.#catalog.load(sceneWork);
      this.#tools.set(sceneTools(sceneWork)(rows).filter(isRunnable));
      this.#catalogStatus.set('ready');
    } catch {
      this.#catalogStatus.set('failed');
    }
  }

  retryCatalog() {
    void this.#loadTools();
  }

  // Only the one list the rail shows can answer a URL. Anything else arrives with nothing chosen
  // and says why, reading the wider catalog only to name the reason.
  async #honourRequest(id: string) {
    const offered = this.#tools().find((tool) => tool.id === id);
    if (offered) {
      this.#choose(offered);
      return;
    }
    this.#chosenId.set(null);
    let rows: readonly Tool[] | null = null;
    try {
      rows = await this.#catalog.load();
    } catch {
      /* The notice below says the catalog could not be read. */
    }
    // The operator may have moved on while the wider catalog loaded.
    if (this.#query().get('tool') !== id || this.#chosenId() !== null) return;
    if (rows === null) {
      this.#requestNotice.set({ code: 'catalog-unavailable', id });
      return;
    }
    const known = rows.find((tool) => tool.id === id);
    if (!known) this.#requestNotice.set({ code: 'unknown-tool', id });
    else if (isTypedTool(known))
      this.#requestNotice.set({
        code: 'refused-tool',
        title: known.title,
        kind: known.faces.transform.kind,
      });
    else this.#requestNotice.set({ code: 'untyped-tool', title: known.title });
  }

  #notice(): SceneNotice | null {
    if (this.#importFailed()) return { code: 'import-failed' };
    const saveFailure: SceneNotice | null = this.#store.saveFailed()
      ? { code: 'save-failed' }
      : null;
    if (this.#saveSinceNavigation() && saveFailure) return saveFailure;
    return (
      this.#sceneNotice() ??
      this.#requestNotice() ??
      saveFailure ??
      (this.#store.storedIgnored() ? { code: 'stored-ignored' } : null)
    );
  }

  // A named value the labels do not cover is the catalog's own word, shown as it stands.
  #choiceLabel(name: string) {
    const { choices } = this.#labels;
    return name in choices ? choices[name as keyof typeof choices]() : name;
  }

  #titleOf(step: CompositionStep) {
    if (step.kind === objectiveKind) return this.#labels.objectiveStep();
    if (step.kind === 'field.clear' && step.params['shape'] !== undefined)
      return this.#labels.shapeRemoved();
    if (isFieldKind(step.kind)) return this.#labels.fieldSteps[step.kind]();
    return this.#tools().find((tool) => tool.id === step.toolId)?.title ?? step.toolId;
  }

  // Where the branch before a comparison ends: the fork if one was made, otherwise the last
  // equip, since an objective alone moves nothing.
  #splitIndex() {
    const steps = this.#store.steps();
    const forked = this.#store.forkIndex();
    if (forked !== null && forked < steps.length) return forked;
    const last = steps.map((step) => step.kind !== objectiveKind).lastIndexOf(true);
    const group = steps[last]?.applyGroup;
    return group?.schema === 'scene-apply-group-v1' ? last + 1 - group.size : last;
  }

  // Selection

  #select(ids: Iterable<UnitId>) {
    const chosen = new Set(ids);
    const selection = this.#baseDefinition()
      .units.map(({ id }) => id)
      .filter((id) => chosen.has(id));
    if (!sameUnits(selection, this.#selection())) {
      this.#pathEdited.set(false);
      if (this.#params()['bullet-speed'] !== undefined) {
        const params = { ...this.#params() };
        delete params['bullet-speed'];
        this.#params.set(params);
      }
    }
    this.#selection.set(selection);
    this.#history.reset();
    this.#history.record(measure(this.#run.value.simulation, selection));
    this.#publish();
  }

  select(id: UnitId, additive = false) {
    if (additive) this.toggle(id);
    else this.#select([id]);
  }

  /** With shooters selected, a plain click on another glyph applies the marked target. */
  selectOnField(id: UnitId, additive: boolean) {
    if (
      !additive &&
      this.#chosenTool()?.faces.transform.kind === 'combat.fire' &&
      this.#selection().length > 0 &&
      !this.#selection().includes(id)
    ) {
      const index = this.#baseDefinition().units.findIndex((unit) => unit.id === id);
      if (index >= 0 && !this.#run.value.simulation.units[index].down) {
        this.setParam('target', index + 1);
        this.equip();
      }
      return;
    }
    this.select(id, additive);
  }

  toggle(id: UnitId) {
    const selected = new Set(this.#selection());
    if (!selected.delete(id)) selected.add(id);
    this.#select(selected);
  }

  marquee(from: Vec2, to: Vec2, additive = false) {
    const left = Math.min(from.x, to.x);
    const right = Math.max(from.x, to.x);
    const top = Math.min(from.y, to.y);
    const bottom = Math.max(from.y, to.y);
    const inside = frameOf(this.#run.value.simulation)
      .units.filter(({ position: { x, y } }) => x >= left && x <= right && y >= top && y <= bottom)
      .map(({ id }) => id);
    this.#select(additive ? [...this.#selection(), ...inside] : inside);
  }

  /** Selects the group a unit moves with; a unit with none stands with its role. */
  selectSquad(id: UnitId) {
    const squad = squadOf(this.#run.value.simulation, id);
    if (squad.length > 0) {
      this.#select(squad);
      return;
    }
    const set = this.#labelSet();
    const roster = this.#baseDefinition().units;
    const label = roster.find((other) => other.id === id)?.labels[set];
    this.#select(roster.filter((other) => other.labels[set] === label).map((other) => other.id));
  }

  clearSelection() {
    this.#select([]);
  }

  // Tools

  // A tool already on these units opens as it was set, since that is what the units are doing.
  #choose(tool: SceneTool, pattern?: number) {
    this.#requestNotice.set(null);
    this.#pathEdited.set(false);
    this.#chosenId.set(tool.id);
    if (tool.faces.transform.kind === 'combat.fire') {
      this.#params.set({});
      return;
    }
    const applied = this.#lastApplied();
    const params = this.#live() ? applied?.params : undefined;
    const base = { ...(params ?? defaultParams(tool.faces.transform)) };
    delete base['bullet-speed'];
    this.#params.set(pattern === undefined ? base : { ...base, pattern });
  }

  /** Chooses a tool from the rail; choosing the chosen tool again puts it down. */
  chooseTool(id: ToolId, pattern?: number) {
    if (id === this.#chosenId() && pattern === undefined) {
      this.#chosenId.set(null);
      return;
    }
    if (id === this.#chosenId() && pattern !== undefined) {
      this.setParam('pattern', pattern);
      this.commitParam();
      return;
    }
    const tool = this.#tools().find((candidate) => candidate.id === id);
    if (!tool) return;
    this.#choose(tool, pattern);
    if (pattern !== undefined) this.commitParam();
  }

  setParam(name: string, value: number) {
    if (this.#params()[name] === value) return;
    this.#params.update((params) => ({ ...params, [name]: value }));
    const tool = this.#chosenTool();
    if (tool && isPathTool(tool)) this.#pathEdited.set(true);
  }

  /** A pending knockout threshold gives the operator time to read the prospective count before Apply. */
  commitParam() {
    const thresholdPending =
      this.#chosenTool()?.faces.transform.kind === 'combat.fire' &&
      this.#params()['knockout-hits'] !== undefined;
    if (this.#live() && !thresholdPending) this.equip();
  }

  // A step records the true frame, not the sampled one the page shows, so a replay applies it at
  // exactly the moment the operator did.
  #currentFrame() {
    return this.#run.value.simulation.tick;
  }

  #apply(step: CompositionStep) {
    this.#commands.next((run) => applyToRun(run, step));
    const applied = refusalOf(this.#run.value.simulation, step) === null;
    if (applied) {
      this.#dispatcher.dispatch(scenePageEvents.stepApplied(step));
      if (!this.#reducedMotion) this.play();
    }
    this.#publish();
    return applied;
  }

  equip() {
    const pending = this.#pendingStep();
    if (pending === null) return;
    const state = applyDueSteps(this.#run.value).simulation;
    const at = state.tick;
    const tool = this.#chosenTool();
    const fire =
      tool?.faces.transform.kind === 'combat.fire'
        ? readFireSettings(tool, state.units, this.#selection(), this.#params(), at)
        : null;
    const steps = fire ? fire.steps : [{ ...pending, at }];
    if (steps.length > 1) {
      const last = steps.length - 1;
      steps[last] = {
        ...steps[last],
        applyGroup: { schema: 'scene-apply-group-v1', size: steps.length },
      };
    }
    if (steps.length && steps.every((step) => this.#apply(step))) {
      if (fire) this.#params.set({});
      this.#pathEdited.set(false);
      this.#lastApplied.set({
        toolId: pending.toolId,
        selection: pending.selection,
        params: pending.params,
      });
    }
  }

  setObjective(point: Vec2) {
    this.#apply({
      at: this.#currentFrame(),
      toolId: objectiveKind,
      kind: objectiveKind,
      selection: [],
      params: { x: round(point.x), y: round(point.y) },
    });
  }

  /**
   * The strategy game's order: go there. Sets the objective and gives the selected units Arrive;
   * units in a formation need no order, because their anchor follows the objective.
   */
  sendTo(point: Vec2) {
    this.setObjective(point);
    const arrive = this.#tools().find((tool) => tool.id === arriveToolId);
    const loose = unitsFollowingNothing(this.#run.value.simulation, this.#selection());
    if (arrive && loose.length > 0)
      this.#apply(
        mapToolToStep(arrive, defaultParams(arrive.faces.transform), loose, this.#currentFrame()),
      );
  }

  // The field

  /** Chooses what a press on the field does; choosing the chosen tool again goes back to select. */
  setFieldTool(tool: FieldToolId) {
    this.#fieldTool.update((current) => (current === tool ? 'select' : tool));
  }

  /** Shows or hides the last search of the first selected unit with a route. */
  toggleSearch() {
    this.#showSearch.update((shown) => !shown);
  }

  // A field edit is a step like any other: it records its true frame and replays there. One the
  // store could not read back, such as a negative size, is never made.
  #fieldStep(kind: FieldKind, params: Readonly<Record<string, number>>) {
    const step = { at: this.#currentFrame(), toolId: kind, kind, selection: [], params };
    if (isSafeStep(step) && resolveShapeNumbers([...this.#store.steps(), step]) !== null) {
      this.#apply(step);
    }
  }

  #geometry() {
    return this.#run.value.simulation.geometry;
  }

  // A new shape is numbered past every shape a step of the composition names, the steps still to
  // come included, so none of them lands on it later.
  #nextShape() {
    const { simulation, scheduled } = applyDueSteps(this.#run.value);
    return nextShapeNumber(
      simulation.geometry,
      [...this.#store.steps(), ...scheduled],
      simulation.props,
    );
  }

  drawWall(from: Vec2, to: Vec2, thickness: number = fieldDefaults.thickness) {
    this.#fieldStep('field.wall', {
      x1: round(from.x),
      y1: round(from.y),
      x2: round(to.x),
      y2: round(to.y),
      thickness,
      shape: this.#nextShape(),
    });
  }

  placeObstacle(centre: Vec2, radius: number = fieldDefaults.radius) {
    this.#fieldStep('field.obstacle', {
      x: round(centre.x),
      y: round(centre.y),
      radius: round(radius),
      shape: this.#nextShape(),
    });
  }

  placeProp(kind: PropKind, point: Vec2) {
    this.#fieldStep('field.prop', {
      x: round(point.x),
      y: round(point.y),
      shape: this.#nextShape(),
      prop: propKinds.indexOf(kind),
    });
  }

  addProp(kind: PropKind) {
    const { width, height } = this.#baseDefinition().field;
    this.placeProp(kind, { x: width / 2, y: height / 2 });
  }

  /** A wall across the field's centre, for the keyboard, to be moved by its numbers. */
  addWall() {
    const { width, height } = this.#baseDefinition().field;
    this.drawWall({ x: width / 2, y: height / 4 }, { x: width / 2, y: (3 * height) / 4 });
  }

  /** An obstacle at the field's centre, for the keyboard, to be moved by its numbers. */
  addObstacle() {
    const { width, height } = this.#baseDefinition().field;
    this.placeObstacle({ x: width / 2, y: height / 2 });
  }

  /**
   * Replaces a shape with one of its numbers changed: an edited coordinate is a step too. The
   * rest keep the values the shape has, not the rounded ones the list shows.
   */
  editShape(shape: number, change: GeometryValue) {
    const edited = shapeParams(this.#geometry(), shape, this.#run.value.simulation.props);
    if (edited) this.#fieldStep(edited.kind, { ...edited.params, [change.name]: change.value });
  }

  removeShape(shape: number) {
    this.#fieldStep('field.clear', { shape });
  }

  /** Takes every wall, obstacle and prop off the field. */
  clearField() {
    this.#fieldStep('field.clear', {});
  }

  setCellSize(size: number) {
    this.#fieldStep('field.grid', { 'cell-size': size });
  }

  // Transport

  play() {
    this.#pausedAtRest = false;
    this.#playing.set(true);
    this.#clock.play();
  }

  pause() {
    this.#stop();
    this.#publish();
  }

  step(steps = 1) {
    this.#pausedAtRest = false;
    this.#clock.tick(steps);
  }

  toggleFeel() {
    this.#feel.update((feel) => !feel);
  }

  #stop() {
    this.#pausedAtRest = false;
    this.#clock.pause();
    this.#playing.set(false);
  }

  /** Puts the field back to its first frame, with these steps still to come. */
  #rewind(steps: readonly CompositionStep[]) {
    const definition = this.#definition();
    this.#pathEdited.set(false);
    this.#importFailed.set(false);
    this.#exported.set(null);
    this.#history.reset();
    this.#commands.next(() => startRun(definition, steps));
  }

  #runAfterRewind() {
    this.#publish();
    if (!this.#reducedMotion && this.#store.steps().length > 0) this.play();
  }

  /** Runs the composition again from the first frame; with feel on, from a fresh seed. */
  restart() {
    this.#stop();
    // The run goes back before the tool was applied, so it is on no units until it is applied.
    this.#lastApplied.set(null);
    if (this.#feel()) this.#seed.set(this.#nextSeed());
    this.#dispatcher.dispatch(scenePageEvents.trialClosed());
    this.#rewind(this.#store.steps());
    this.#runAfterRewind();
  }

  /** Puts the composition down and returns the field to idle. */
  clear() {
    this.#stop();
    this.#lastApplied.set(null);
    this.#rewind([]);
    this.#dispatcher.dispatch(scenePageEvents.runReset());
    this.#publish();
  }

  setLabelSet(set: LabelSet) {
    this.#labelSet.set(set);
  }

  noteKeyboard() {
    this.#keyboard.set(true);
  }

  // Trials

  fork() {
    this.#dispatcher.dispatch(scenePageEvents.branchForked());
  }

  /**
   * Runs the branch before the split against the branch after it over the next ten seconds, from
   * one seed, then takes the live run back to the split so the two can be watched parting.
   */
  compare() {
    const split = this.#splitIndex();
    if (split < 0) return;
    const steps = this.#store.steps();
    // A step made after a rewind can stand earlier in the run than the split itself.
    const from = Math.min(...steps.slice(split).map((step) => step.at));
    const start = advanceRun(startRun(this.#definition(), steps), from);
    const groupEnd = steps.findIndex(
      (step, index) =>
        step.applyGroup?.schema === 'scene-apply-group-v1' &&
        index + 1 - step.applyGroup.size === split,
    );
    const focus =
      groupEnd < 0
        ? steps[split].selection
        : steps.slice(split, groupEnd + 1).flatMap((step) => step.selection);
    const { trial, framesA } = runTrial({
      id: `trial-${this.#store.keptTrials().length + 1}`,
      start,
      branchA: { label: 'before', steps: steps.slice(0, split) },
      branchB: { label: 'after', steps },
      frames: trialFrames,
      sampleEvery: trialSampleEvery,
      focus,
    });
    this.#stop();
    this.#ghostFrames.set(framesA);
    this.#dispatcher.dispatch(scenePageEvents.trialCompared(trial));
    this.#history.reset();
    this.#commands.next(() => start);
    this.#runAfterRewind();
  }

  keepTrial() {
    this.#dispatcher.dispatch(scenePageEvents.trialKept());
  }

  closeTrial() {
    this.#dispatcher.dispatch(scenePageEvents.trialClosed());
  }

  /** Opening a shelf entry starts its bundled run and makes that entry available on a reload. */
  openScene(id: string) {
    const reopening = id === this.sceneId();
    this.#switchScene(id);
    const requested = this.#query().get('tool');
    if (reopening && requested && this.#catalogStatus() === 'ready')
      void this.#honourRequest(requested);
    void this.#router.navigate([], {
      queryParams: { scene: id === this.#home.id ? null : id },
      queryParamsHandling: 'merge',
    });
  }

  #switchScene(id: string) {
    const demo = this.#demos.find((entry) => entry.definition.id === id);
    this.#stop();
    this.#baseDefinition.set(demo?.definition ?? this.#home);
    this.#selection.set([]);
    this.#chosenId.set(null);
    this.#lastApplied.set(null);
    this.#params.set({});
    this.#fieldTool.set('select');
    this.#showSearch.set(false);
    this.#feel.set(false);
    this.#sceneNotice.set(null);
    if (demo) this.#open(demo.composition);
    else {
      this.#seed.set(this.#home.seed);
      this.clear();
    }
  }

  // Compositions

  note(text: string) {
    this.#dispatcher.dispatch(scenePageEvents.noteChanged(text));
  }

  #composition(): Composition {
    const steps = this.#store.steps();
    const titles = steps
      .filter((step) => step.kind !== objectiveKind)
      .map((step) => this.#titleOf(step));
    return {
      id: nextCompositionId(this.#store.compositions()),
      title: [...new Set(titles)].join(' · ') || this.#labels.objectiveStep(),
      sceneId: this.sceneId(),
      seed: this.#seed(),
      steps,
      note: this.#store.note(),
      trials: this.#store.keptTrials(),
    };
  }

  save() {
    if (this.#store.steps().length === 0) return;
    this.#saveSinceNavigation.set(true);
    this.#importFailed.set(false);
    // Another tab may have saved since this one read the list, and a save writes the whole list.
    // After a failed save the list here is the only copy of that composition, so it stands.
    if (!this.#store.saveFailed()) this.#store.readFromStorage();
    this.#dispatcher.dispatch(scenePageEvents.compositionSaved(this.#composition()));
  }

  /** Replays a composition from its own seed, so it runs exactly as it did when saved. */
  open(id: string) {
    const composition = this.#store
      .compositionsFor(this.sceneId())
      .find((candidate) => candidate.id === id);
    if (composition) this.#open(composition);
  }

  #open(composition: Composition) {
    this.#stop();
    this.#seed.set(composition.seed);
    this.#lastApplied.set(null);
    this.#rewind(composition.steps);
    this.#dispatcher.dispatch(scenePageEvents.compositionOpened(composition));
    this.#runAfterRewind();
  }

  exportJson() {
    const text = encodeExport(this.#composition());
    this.#exported.set(text);
    return text;
  }

  importJson(text: string) {
    const composition = parseExport(text, this.sceneId());
    this.#importFailed.set(composition === null);
    if (composition) this.#open(composition);
  }
}
