import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';

import { createCatalogLoader, sceneTools } from '@dotln-angular/catalog';
import type { Tool } from '@dotln-angular/models';
import { sceneTransformKinds } from '@dotln-angular/models';
import { encodeExport, SceneStore } from '@dotln-angular/scene-data-access';
import type { Composition, SceneFrame } from '@dotln-angular/scene-engine';
import {
  advanceRun,
  applyStep,
  createSimulation,
  frameOf,
  hashFrame,
  interpretedKinds,
  objectiveKind,
  previewStep,
  readsParam,
  runBranch,
  startRun,
} from '@dotln-angular/scene-engine';

import { provideSceneFacadeTestKit, type SceneFacadeKitOptions } from '../../../testing/src';
import campPin from '../../testing/fixtures/camp-known-outcome.json';
import numbersPin from '../../testing/fixtures/numbers-known-outcome.json';
import legacyRange from '../../testing/fixtures/range-known-outcome.json';
import { defaultParams, isRunnable, isTypedTool, stepSize } from '../mappers/tool-mapper';
import { sceneTwenty } from '../providers/provide-scene-feature';
import { TextSceneRenderer } from '../renderers/text-scene-renderer';
import { SceneFacade } from './scene.facade';

const flockId = 'aifg-a:145';
const arriveId = 'aifg-a:112';
const fixedId = 'aifg-a:174';
const twoLevelId = 'aifg-a:177';
const storageKey = 'dotln-angular.scene';

const ids = sceneTwenty.units.map((unit) => unit.id);
const twelve = ids.slice(0, 12);

let bundled: readonly Tool[];
beforeAll(async () => {
  bundled = await createCatalogLoader().load('aifg');
});

async function setUp(options: SceneFacadeKitOptions = {}, url?: string, stored?: string) {
  const kit = provideSceneFacadeTestKit({ tools: bundled, ...options });
  if (stored !== undefined) kit.store.values.set(storageKey, stored);
  TestBed.configureTestingModule({ providers: [...kit.providers] });
  if (url) await TestBed.inject(Router).navigateByUrl(url);
  const facade = TestBed.inject(SceneFacade);
  await TestBed.inject(Router).navigated;
  await vi.waitFor(() => expect(facade.vm().rail.status).toBe('ready'));
  TestBed.tick();
  await Promise.resolve();
  return { kit, facade };
}

const figure = (facade: SceneFacade, id: string) =>
  facade.vm().instruments.find((reading) => reading.id === id);

const railTitles = (facade: SceneFacade) =>
  facade.vm().rail.groups.flatMap((group) => group.tools.map((tool) => tool.title));

const selectTwelve = (facade: SceneFacade) => {
  for (const id of twelve) facade.toggle(id);
};

function lastFrame(facade: SceneFacade) {
  let latest: SceneFrame | undefined;
  facade.frames$.subscribe((frame) => (latest = frame)).unsubscribe();
  if (!latest) throw new Error('The scene has no frame.');
  return latest;
}

const importedComposition = (steps: Composition['steps']): Composition => ({
  id: 'imported',
  title: 'Imported',
  sceneId: 'the-twenty',
  seed: 1,
  steps,
  note: '',
  trials: [],
});

describe('damage demos', () => {
  it('imports a legacy volley with the original frame hashes, full health and rest tick', async () => {
    const { facade, kit } = await setUp({ reducedMotion: false });
    facade.importJson(
      encodeExport({ ...importedComposition(legacyRange.branchA), seed: legacyRange.seed }),
    );
    const samples = [hashFrame(lastFrame(facade))];
    for (let tick = 1; tick <= legacyRange.frames; tick++) {
      if (facade.vm().transport.playing) kit.clock.tick();
      if (tick % legacyRange.sampleEvery === 0) samples.push(hashFrame(lastFrame(facade)));
    }
    const last = lastFrame(facade);
    expect(samples).toEqual(legacyRange.hashes.a);
    expect(last.frameNo).toBe(105);
    expect(last.units.reduce((sum, unit) => sum + unit.hits, 0)).toBe(9);
    expect(last.units.every((unit) => unit.health === unit.maxHealth)).toBe(true);
  });

  it.each(['shelf', 'query'])(
    'opens Camp with its bundled composition from the %s and replays the pin',
    async (source) => {
      const { facade } = await setUp(
        { reducedMotion: true },
        source === 'query' ? '/?scene=camp' : undefined,
      );
      if (source === 'shelf') facade.openScene('camp');
      expect(facade.sceneId()).toBe('camp');
      const hashes = [hashFrame(lastFrame(facade))];
      for (let i = 0; i < campPin.frames; i += campPin.sampleEvery) {
        facade.step(campPin.sampleEvery);
        hashes.push(hashFrame(lastFrame(facade)));
      }
      expect(hashes).toEqual(campPin.hashes);
    },
  );

  it('opens Numbers from its query alongside the requested tool', async () => {
    const { facade } = await setUp({}, '/?scene=numbers&tool=aifg-a:161');
    expect(facade.sceneId()).toBe('numbers');
    expect(facade.vm().transport).toMatchObject({
      units: 8,
      seed: numbersPin.seed,
      playing: false,
    });
    expect(facade.vm().inspector?.title).toBe('Aiming and shooting');
    expect(TestBed.inject(SceneStore).steps().length).toBe(3);
    facade.openScene('numbers');
    TestBed.tick();
    expect(facade.vm().inspector?.title).toBe('Aiming and shooting');
  });

  it('opens The Twenty with a notice for an unknown scene', async () => {
    const { facade } = await setUp({}, '/?scene=missing&tool=aifg-a:161');
    expect(facade.sceneId()).toBe('the-twenty');
    expect(facade.vm().notice).toEqual({ code: 'unknown-scene', id: 'missing' });
    facade.importJson(encodeExport({ ...importedComposition([]), sceneId: 'numbers' }));
    expect(facade.vm().notice?.code).toBe('import-failed');
  });

  it('reports a fresh unknown scene after an earlier refused import into the same fallback', async () => {
    const { facade } = await setUp();
    facade.importJson(encodeExport({ ...importedComposition([]), sceneId: 'numbers' }));
    expect(facade.vm().notice?.code).toBe('import-failed');
    await TestBed.inject(Router).navigateByUrl('/?scene=missing');
    TestBed.tick();
    expect(facade.vm().notice).toEqual({ code: 'unknown-scene', id: 'missing' });
  });

  it('records a zero-amount critical in the text feed and settles the clock at engine rest', async () => {
    const { facade, kit } = await setUp({ reducedMotion: false });
    const steps = legacyRange.branchA.map((step) => ({
      ...step,
      params: { ...step.params, damage: 0, 'crit-chance': 100 },
    }));
    facade.importJson(encodeExport({ ...importedComposition(steps), seed: legacyRange.seed }));
    for (let tick = 0; tick < 300 && facade.vm().transport.playing; tick++) kit.clock.tick();
    const frame = lastFrame(facade);
    expect(frame.frameNo).toBe(105);
    expect(frame.events.some((e) => e.kind === 'hit' && e.amount === 0 && e.critical)).toBe(true);
  });

  it('opens the shelf’s Numbers run at the pinned hashes and critical hits', async () => {
    const { facade } = await setUp();
    facade.openScene('numbers');
    const hashes = [hashFrame(lastFrame(facade))];
    const critical: { tick: number; unitId: string }[] = [];
    for (let tick = 1; tick <= numbersPin.frames; tick++) {
      facade.step();
      const frame = lastFrame(facade);
      if (tick % numbersPin.sampleEvery === 0) hashes.push(hashFrame(frame));
      critical.push(
        ...frame.events
          .filter((e) => e.kind === 'hit' && e.critical && e.tick === tick)
          .map(({ tick, unitId }) => ({ tick, unitId })),
      );
    }
    expect(hashes).toEqual(numbersPin.hashes);
    expect(critical).toEqual(numbersPin.criticalHits);
  });

  it('lists only the open scene’s saves while keeping both across reload', async () => {
    const { facade, kit } = await setUp();
    facade.importJson(encodeExport(importedComposition(legacyRange.branchA)));
    facade.save();
    facade.openScene('numbers');
    expect(facade.vm().log.compositions).toEqual([]);
    facade.save();
    const numbersSaved = facade.vm().log.compositions[0].id;
    const otherExport = facade.exportJson();
    facade.openScene('the-twenty');
    facade.importJson(otherExport);
    expect(facade.vm().notice?.code).toBe('import-failed');
    expect(facade.vm().log.compositions.map(({ id }) => id)).toEqual(['composition-1']);
    TestBed.tick();
    const stored = kit.store.values.get(storageKey);
    TestBed.resetTestingModule();
    const later = await setUp({}, '/?scene=numbers', stored);
    expect(later.facade.vm().log.compositions.map(({ id }) => id)).toEqual([numbersSaved]);
    later.facade.openScene('the-twenty');
    expect(later.facade.vm().log.compositions.map(({ id }) => id)).toEqual(['composition-1']);
  });

  it('holds a live clock for a visible damage label and settles at engine rest with numbers off', async () => {
    const { facade, kit } = await setUp({ reducedMotion: false });
    const volley = legacyRange.branchA.map((step) => ({
      ...step,
      params: { ...step.params, damage: 1, 'crit-chance': 100, 'crit-multiplier': 2 },
    }));
    const playToRest = () => {
      facade.importJson(encodeExport({ ...importedComposition(volley), seed: legacyRange.seed }));
      for (let tick = 0; tick < 300 && facade.vm().transport.playing; tick++) kit.clock.tick();
      return lastFrame(facade);
    };
    const on = playToRest();
    facade.display.setLayer('numbers', false);
    const off = playToRest();
    const lastHit = off.events.filter((event) => event.kind === 'hit').at(-1);
    assert.isDefined(lastHit);
    expect(off.frameNo).toBe(105);
    expect(on.frameNo).toBe(lastHit.tick + Math.ceil(facade.display.options().stay * 1.5));
    facade.display.setLayer('numbers', true);
    TestBed.tick();
    expect(facade.vm().transport.playing).toBe(true);
    facade.pause();
    facade.display.setLayer('numbers', false);
    TestBed.tick();
    facade.display.setLayer('numbers', true);
    TestBed.tick();
    expect(facade.vm().transport.playing).toBe(false);
  });
});

describe('the selected pieces’ fire settings', () => {
  const markPieces = async () => {
    const { facade } = await setUp({}, '/?scene=numbers');
    facade.step(60);
    facade.select('unit-01');
    facade.chooseTool('aifg-a:161');
    return facade;
  };
  const param = (facade: SceneFacade, name: string) =>
    facade.vm().inspector?.params.find((entry) => entry.name === name);

  it.each([0, 12])('reads the two marks due at tick %i before a rate edit', async (at) => {
    const { facade } = await setUp({}, '/?scene=numbers');
    const store = TestBed.inject(SceneStore);
    if (at > 0) {
      const due = store.steps().map((step) => ({ ...step, at }));
      facade.importJson(
        encodeExport({ ...importedComposition(due), sceneId: 'numbers', seed: numbersPin.seed }),
      );
      facade.step(at);
    }
    facade.select('unit-01');
    facade.chooseTool('aifg-a:161');
    expect(facade.vm().inspector?.targets?.selected).toBe(4);
    facade.setParam('rate', 7);
    facade.toggle('unit-02');
    expect(param(facade, 'rate')?.value).toBe(7);
    expect(facade.vm().inspector?.targets?.selected).toBeNull();
    facade.equip();
    const groups = store.steps().slice(-2);
    expect(groups.map((step) => [step.at, step.params['target'], step.params['rate']])).toEqual([
      [at, 4, 7],
      [at, 5, 7],
    ]);
    facade.compare();
    const trial = store.trial();
    expect(trial?.branchA.steps).toHaveLength(3);
    expect(trial?.branchB.steps.slice(-2)).toEqual(groups);
    expect(trial?.focus).toEqual(['unit-01', 'unit-02']);
    const saved = facade.exportJson();
    facade.importJson(saved);
    facade.compare();
    const restored = store.trial();
    expect(restored?.branchA.steps).toEqual(trial?.branchA.steps);
    expect(restored?.branchB.steps).toEqual(trial?.branchB.steps);
    expect(restored?.focus).toEqual(trial?.focus);
  });

  it('compares each older equipment step independently when it carries untagged metadata', async () => {
    const { facade } = await setUp({}, '/?scene=numbers');
    const store = TestBed.inject(SceneStore);
    const steps = store
      .steps()
      .map((step, i, all) => (i === all.length - 1 ? { ...step, applyGroupSize: 2 } : step));
    facade.importJson(
      encodeExport({ ...importedComposition(steps), sceneId: 'numbers', seed: numbersPin.seed }),
    );
    facade.compare();
    expect(store.trial()?.branchA.steps).toHaveLength(steps.length - 1);
    expect(store.trial()?.focus).toEqual(steps[steps.length - 1].selection);
  });

  it('compares a later separate Apply on the same tick as a previous group after transfer', async () => {
    const facade = await markPieces();
    facade.toggle('unit-02');
    facade.setParam('rate', 5);
    facade.equip();
    facade.select('unit-01');
    facade.setParam('rate', 6);
    facade.equip();
    facade.importJson(facade.exportJson());
    facade.compare();
    const trial = TestBed.inject(SceneStore).trial();
    expect(trial?.branchA.steps).toHaveLength(5);
    expect(trial?.branchB.steps).toHaveLength(6);
    expect(trial?.focus).toEqual(['unit-01']);
  });

  it('preserves an idle piece beside an objective mark through a rate edit and replay', async () => {
    const { facade } = await setUp();
    const objective = {
      ...legacyRange.branchA[0],
      selection: ['unit-01'],
      params: { ...legacyRange.branchA[0].params, target: 0 },
    };
    facade.importJson(encodeExport(importedComposition([objective])));
    facade.select('unit-01');
    facade.toggle('unit-02');
    facade.chooseTool('aifg-a:161');
    expect(facade.vm().inspector?.targets?.selected).toBeNull();
    facade.setParam('rate', 5);
    facade.equip();
    const saved = JSON.parse(facade.exportJson()).composition as Composition;
    const replay = advanceRun(
      startRun({ ...sceneTwenty, seed: saved.seed }, saved.steps),
      1,
    ).simulation;
    expect(
      replay.units
        .slice(0, 2)
        .map(({ launcher }) => [launcher.target, launcher.rate, launcher.damage]),
    ).toEqual([
      [0, 5, 0],
      [null, 5, 0],
    ]);
    facade.step();
    expect(lastFrame(facade)).toEqual(frameOf(replay));
    facade.setParam('target', 4);
    facade.equip();
    const edited = TestBed.inject(SceneStore)
      .steps()
      .filter((step) => step.at === 1);
    expect(edited.flatMap((step) => step.selection)).toEqual(['unit-01', 'unit-02']);
    expect(
      edited.every(
        (step) =>
          step.params['target'] === 4 && step.params['damage'] === 0 && step.params['rate'] === 5,
      ),
    ).toBe(true);
  });

  it('keeps a configured unmarked piece unmarked when it is later edited alone', async () => {
    const { facade } = await setUp();
    const objective = {
      ...legacyRange.branchA[0],
      selection: ['unit-01'],
      params: { ...legacyRange.branchA[0].params, target: 0 },
    };
    facade.importJson(encodeExport(importedComposition([objective])));
    facade.select('unit-01');
    facade.toggle('unit-02');
    facade.chooseTool('aifg-a:161');
    facade.setParam('rate', 5);
    facade.equip();
    facade.select('unit-02');
    expect(facade.vm().inspector?.targets?.selected).toBe(-1);
    expect(param(facade, 'damage')?.value).toBe(0);
    facade.setParam('rate', 6);
    facade.equip();
    const exported = facade.exportJson();
    facade.importJson(exported);
    facade.step();
    expect(facade.vm().inspector?.targets?.selected).toBe(-1);
    expect(TestBed.inject(SceneStore).steps().at(-1)?.params).toMatchObject({
      target: -1,
      rate: 6,
      damage: 0,
    });
  });

  it('keeps the field paused when reduced motion and a layer reveal a retained label', async () => {
    const facade = await markPieces();
    facade.display.setLayer('numbers', false);
    TestBed.tick();
    facade.display.setLayer('numbers', true);
    TestBed.tick();
    expect(lastFrame(facade).events.some((event) => event.kind === 'hit' && event.critical)).toBe(
      true,
    );
    expect(facade.vm().transport.playing).toBe(false);
  });

  it('opens on the standing piece’s mark and current settings', async () => {
    const facade = await markPieces();
    expect(facade.vm().inspector?.targets?.selected).toBe(4);
    expect(param(facade, 'damage')?.value).toBe(10);
    expect(param(facade, 'crit-chance')?.value).toBe(30);
  });

  it('reads mixed marks and settings, and a shared rate', async () => {
    const facade = await markPieces();
    facade.toggle('unit-02');
    expect(facade.vm().inspector?.targets?.selected).toBeNull();
    expect(param(facade, 'damage')?.mixed).toBe(true);
    expect(param(facade, 'rate')).toMatchObject({ value: 2, mixed: false });
  });

  it('counts pieces already at the proposed knockout count before Apply', async () => {
    const facade = await markPieces();
    facade.equip();
    const store = TestBed.inject(SceneStore);
    expect(facade.vm().live).toBe(true);
    const before = store.steps().length;
    facade.setParam('knockout-hits', 1);
    facade.commitParam();
    expect(facade.vm().inspector?.targets?.knockoutCount).toBe(3);
    expect(store.steps()).toHaveLength(before);
    facade.equip();
    expect(store.steps().at(-1)?.params['knockout-hits']).toBe(1);
  });

  it('changes one fire setting without dropping the selected mark', async () => {
    const facade = await markPieces();
    facade.setParam('rate', 7);
    facade.equip();
    expect(TestBed.inject(SceneStore).steps().at(-1)?.params).toMatchObject({
      target: 4,
      rate: 7,
      damage: 10,
    });
    expect(facade.vm().inspector?.targets?.selected).toBe(4);
  });

  it('records separate settings for two marks and keeps both in the live run and its export', async () => {
    const facade = await markPieces();
    facade.toggle('unit-02');
    facade.setParam('rate', 7);
    facade.equip();
    const groups = TestBed.inject(SceneStore).steps().slice(-2);
    expect(groups).toMatchObject([
      { at: 60, selection: ['unit-01'], params: { target: 4, rate: 7, damage: 10 } },
      { at: 60, selection: ['unit-02'], params: { target: 5, rate: 7, damage: 8 } },
    ]);
    const settings = () =>
      ['unit-01', 'unit-02'].map((id) => {
        facade.select(id);
        return [
          facade.vm().inspector?.targets?.selected,
          param(facade, 'rate')?.value,
          param(facade, 'damage')?.value,
        ];
      });
    facade.step(2);
    expect(settings()).toEqual([
      [4, 7, 10],
      [5, 7, 8],
    ]);
    const live = lastFrame(facade);
    const exported = facade.exportJson();
    facade.importJson(exported);
    facade.step(62);
    expect(settings()).toEqual([
      [4, 7, 10],
      [5, 7, 8],
    ]);
    expect(lastFrame(facade)).toEqual(live);
  });
});

const unrunnable = (at: number) => ({
  at,
  toolId: 'x',
  kind: 'ground.influence',
  selection: ['unit-01'],
  params: {},
});

it('carries a shared cue tempo between tools and preserves mixed speeds until edited', async () => {
  const { facade } = await setUp();
  const store = TestBed.inject(SceneStore);
  const speed = () => facade.vm().inspector?.params.find(({ name }) => name === 'bullet-speed');
  facade.select(ids[0]);
  facade.chooseTool('aifg-a:163');
  facade.equip();
  facade.chooseTool('aifg-a:161');
  facade.setParam('bullet-speed', 72);
  facade.equip();
  facade.chooseTool('aifg-a:162');
  expect(speed()).toMatchObject({ label: 'Cue tempo', value: 72, mixed: false });
  facade.setParam('drag', 0.3);
  facade.equip();
  expect(store.steps().at(-1)?.params).toMatchObject({ 'bullet-speed': 72, drag: 0.3 });

  facade.toggle(ids[1]);
  expect(speed()).toMatchObject({ label: 'Shot speed / cue tempo', mixed: true });
  facade.equip();
  expect(store.steps().at(-1)?.params).not.toHaveProperty('bullet-speed');
  facade.select(ids[0]);
  expect(speed()?.value).toBe(72);
  facade.select(ids[1]);
  expect(speed()?.value).toBe(36);
  facade.toggle(ids[0]);
  facade.setParam('bullet-speed', 36);
  facade.equip();
  expect(store.steps().at(-1)?.params['bullet-speed']).toBe(36);
  expect(speed()?.mixed).toBe(false);
});

const flockStep = (at: number) => ({
  at,
  toolId: flockId,
  kind: 'steer.blend',
  selection: twelve,
  params: { 'separation-weight': 2, 'cohesion-weight': 1, 'velocity-match-weight': 1 },
});

describe('the rail', () => {
  it('lists the floor of tools, grouped by what they do', async () => {
    const { facade } = await setUp();
    expect(railTitles(facade)).toEqual(
      expect.arrayContaining([
        'Seek',
        'Arrive',
        'Separation',
        'Velocity matching',
        'Wander',
        'Flocking',
        'Priority steering',
        'Two-level formation steering',
        'Fixed formations',
        'Slot assignment',
      ]),
    );
    expect(facade.vm().rail.groups.map((group) => group.id)).toEqual([
      'move',
      'ways',
      'group',
      'avoid',
      'form',
      'fight',
      'mind',
    ]);
  });

  it('names the wedge, line and column under the two-level tool', async () => {
    const { facade } = await setUp();
    const form = facade.vm().rail.groups.find((group) => group.id === 'form');
    const twoLevel = form?.tools.find((tool) => tool.id === twoLevelId);
    expect(twoLevel?.patterns.map((pattern) => pattern.label)).toEqual(['Wedge', 'Line', 'Column']);
  });

  it('puts all five shot and aim tools together', async () => {
    const { facade } = await setUp();
    expect(
      facade
        .vm()
        .rail.groups.find((group) => group.id === 'fight')
        ?.tools.map((tool) => tool.id)
        .sort(),
    ).toEqual(['aifg-a:161', 'aifg-a:162', 'aifg-a:163', 'aifg-a:166', 'aifg-a:167']);
  });

  it('holds the four mind tools to their parameter contracts', async () => {
    const { facade } = await setUp();
    const rows = facade
      .vm()
      .rail.groups.find((g) => g.id === 'mind')
      ?.tools.map(({ id }) => {
        const tool = bundled.find((t) => t.id === id);
        if (!tool || !isRunnable(tool)) throw Error(id);
        const { kind, params } = tool.faces.transform;
        for (const p of params) {
          const steps = (p.default - p.min) / stepSize(p);
          expect(steps).toBeCloseTo(Math.round(steps));
        }
        return [id, kind, params.map((p) => [p.name, p.unit, p.default, p.min, p.max])];
      });
    const power = ['utility-power', 'power', 2, 1, 4];
    expect(rows).toEqual([
      [
        'aifg-a:346',
        'mind.goals',
        [
          ['food-rate', 'points per second', 4, 0, 20],
          ['rest-rate', 'points per second', 2, 0, 20],
          ['company-rate', 'points per second', 3, 0, 20],
          ['fun-rate', 'points per second', 2.5, 0, 20],
          ['press-level', 'points', 50, 0, 100],
        ],
      ],
      ['aifg-a:349', 'mind.select', []],
      ['aifg-a:350', 'mind.select', [power]],
      ['aifg-a:351', 'mind.select', [power, ['time-weight', 'times', 1, 0, 4]]],
    ]);
    for (const suffix of [352, 354, 356])
      expect(bundled.find((t) => t.id === 'aifg-a:' + suffix)?.status).toBe('untyped');
  });

  it('offers only tools whose kind the engine interprets', async () => {
    const { facade } = await setUp();
    const offered = facade.vm().rail.groups.flatMap((group) => group.tools);
    const kinds = new Set(
      offered.map((entry) => {
        const tool = bundled.find((row) => row.id === entry.id);
        return tool?.status === 'typed' ? tool.faces.transform.kind : 'untyped';
      }),
    );
    for (const kind of kinds) expect(interpretedKinds).toContain(kind);
  });

  it('agrees with the kinds the shared models say the engine runs', () => {
    expect([...interpretedKinds].sort()).toEqual([...sceneTransformKinds].sort());
  });

  it('offers exactly the AI for Games rows typed with a kind the engine runs', async () => {
    const { facade } = await setUp();
    const offered = facade.vm().rail.groups.flatMap((group) => group.tools.map(({ id }) => id));
    const runnable = sceneTools('aifg')(bundled)
      .filter(isRunnable)
      .map(({ id }) => id);
    expect([...offered].sort()).toEqual([...runnable].sort());
    expect(offered).toHaveLength(runnable.length);
  });

  it('puts the path tools in ways and both avoidance rows in avoid', async () => {
    const { facade } = await setUp();
    const group = (id: string) =>
      facade.vm().rail.groups.find((candidate) => candidate.tools.some((tool) => tool.id === id))
        ?.id;
    for (const id of ['aifg-a:222', 'aifg-a:212', 'aifg-a:254', 'aifg-a:127', 'aifg-a:129'])
      expect(group(id)).toBe('ways');
    for (const id of ['aifg-a:253', 'aifg-b:30', 'aifg-b:48', 'aifg-b:49', 'aifg-b:50'])
      expect(group(id)).toBe('ways');
    expect(group('aifg-a:137')).toBe('avoid');
    expect(group('aifg-a:134')).toBe('avoid');
  });

  it('every offered tool runs at its defaults, with every parameter read', async () => {
    const { facade } = await setUp();
    const offered = facade.vm().rail.groups.flatMap((group) => group.tools);
    expect(offered).toHaveLength(sceneTools('aifg')(bundled).filter(isRunnable).length);
    const objective = {
      at: 0,
      toolId: objectiveKind,
      kind: objectiveKind,
      selection: [],
      params: { x: 90, y: 60 },
    };
    const start = createSimulation(sceneTwenty);
    const withObjective = applyStep(start, objective).state;
    for (const entry of offered) {
      const tool = bundled.find((row) => row.id === entry.id);
      if (!tool || !isRunnable(tool)) throw new Error(`${entry.id} is not runnable`);
      for (const { name } of tool.faces.transform.params) expect(readsParam(name)).toBe(true);
      const step = {
        at: 0,
        toolId: tool.id,
        kind: tool.faces.transform.kind,
        selection: twelve,
        params: defaultParams(tool.faces.transform),
      };
      expect(applyStep(start, step).refusal).toBeNull();
      expect(applyStep(withObjective, step).refusal).toBeNull();
    }
  });

  it('marks a catalog failure and recovers on retry', async () => {
    const kit = provideSceneFacadeTestKit({ tools: bundled });
    const { load } = kit.catalog.loader;
    kit.catalog.loader.load = () => Promise.reject(new Error('offline'));
    TestBed.configureTestingModule({ providers: [...kit.providers] });
    const facade = TestBed.inject(SceneFacade);
    await vi.waitFor(() => expect(facade.vm().rail.status).toBe('failed'));
    kit.catalog.loader.load = load;
    facade.retryCatalog();
    await vi.waitFor(() => expect(facade.vm().rail.status).toBe('ready'));
    expect(railTitles(facade)).toContain('Flocking');
  });
});

describe('a tool named in the URL', () => {
  it('arrives chosen', async () => {
    const { facade } = await setUp({}, `/?tool=${flockId}`);
    await vi.waitFor(() => expect(facade.vm().inspector?.title).toBe('Flocking'));
    expect(facade.vm().notice).toBeNull();
  });

  it('with an unknown id, arrives with no tool chosen and says so', async () => {
    const { facade } = await setUp({}, '/?tool=nope:1');
    await vi.waitFor(() =>
      expect(facade.vm().notice).toEqual({ code: 'unknown-tool', id: 'nope:1' }),
    );
    expect(facade.vm().inspector).toBeNull();
  });

  it('with a typed tool the engine refuses, names the kind', async () => {
    const refused = bundled.filter(isTypedTool).find((tool): boolean => !isRunnable(tool));
    if (!refused) throw new Error('The bundled catalog has no refused tool to try.');
    const { facade } = await setUp({}, `/?tool=${refused.id}`);
    await vi.waitFor(() =>
      expect(facade.vm().notice).toEqual({
        code: 'refused-tool',
        title: refused.title,
        kind: refused.faces.transform.kind,
      }),
    );
    expect(facade.vm().inspector).toBeNull();
  });

  it('with an untyped row, says it has no transform yet', async () => {
    const untyped = bundled.find((tool) => tool.status === 'untyped') as Tool;
    const { facade } = await setUp({}, `/?tool=${untyped.id}`);
    await vi.waitFor(() =>
      expect(facade.vm().notice).toEqual({ code: 'untyped-tool', title: untyped.title }),
    );
  });

  it('blames the catalog, not the tool, when the catalog cannot be read', async () => {
    const kit = provideSceneFacadeTestKit({ tools: bundled });
    const { load } = kit.catalog.loader;
    kit.catalog.loader.load = (work) =>
      work === undefined
        ? Promise.reject(new Error('offline'))
        : load.call(kit.catalog.loader, work);
    TestBed.configureTestingModule({ providers: [...kit.providers] });
    await TestBed.inject(Router).navigateByUrl('/?tool=nope:1');
    const facade = TestBed.inject(SceneFacade);
    await vi.waitFor(() =>
      expect(facade.vm().notice).toEqual({ code: 'catalog-unavailable', id: 'nope:1' }),
    );
  });

  it('drops a late answer once the operator has chosen a tool', async () => {
    const kit = provideSceneFacadeTestKit({ tools: bundled });
    const { load } = kit.catalog.loader;
    let answer: (rows: readonly Tool[]) => void = () => undefined;
    kit.catalog.loader.load = (work) =>
      work === undefined
        ? new Promise((resolve) => (answer = resolve))
        : load.call(kit.catalog.loader, work);
    TestBed.configureTestingModule({ providers: [...kit.providers] });
    await TestBed.inject(Router).navigateByUrl('/?tool=nope:1');
    const facade = TestBed.inject(SceneFacade);
    await vi.waitFor(() => expect(facade.vm().rail.status).toBe('ready'));
    TestBed.tick();
    facade.chooseTool(flockId);
    answer(bundled);
    await Promise.resolve();
    await Promise.resolve();
    expect(facade.vm().notice).toBeNull();
    expect(facade.vm().inspector?.title).toBe('Flocking');
  });

  it('keeps the requested tool guidance after a successful save', async () => {
    const { facade } = await setUp({}, '/?tool=nope:1');
    const notice = { code: 'unknown-tool', id: 'nope:1' };
    await vi.waitFor(() => expect(facade.vm().notice).toEqual(notice));
    facade.importJson(encodeExport(importedComposition([flockStep(0)])));
    facade.save();
    TestBed.tick();
    expect(facade.vm().log.compositions).toHaveLength(1);
    expect(facade.vm().notice).toEqual(notice);
  });

  it('forgets its notice once the URL stops naming the tool', async () => {
    const { facade } = await setUp({}, '/?tool=nope:1');
    await vi.waitFor(() => expect(facade.vm().notice).not.toBeNull());
    await TestBed.inject(Router).navigateByUrl('/');
    TestBed.tick();
    expect(facade.vm().notice).toBeNull();
  });
});

describe('selection', () => {
  it('a click selects one unit and replaces what was selected', async () => {
    const { facade } = await setUp();
    facade.select('unit-01');
    facade.select('unit-02');
    expect(facade.vm().selection).toEqual(['unit-02']);
  });

  it('a shift-click adds and removes', async () => {
    const { facade } = await setUp();
    facade.select('unit-01');
    facade.select('unit-02', true);
    expect(facade.vm().selection).toEqual(['unit-01', 'unit-02']);
    facade.select('unit-01', true);
    expect(facade.vm().selection).toEqual(['unit-02']);
  });

  it('a marquee selects what is inside it, in any drag direction', async () => {
    const { facade } = await setUp();
    facade.marquee({ x: 120, y: 80 }, { x: 0, y: 0 });
    expect(facade.vm().selection).toHaveLength(20);
    facade.marquee({ x: 0, y: 0 }, { x: 1, y: 1 });
    expect(facade.vm().selection).toEqual([]);
  });

  it('a shift-marquee adds to the selection', async () => {
    const { facade } = await setUp();
    facade.select('unit-20');
    const first = sceneTwenty.units[0].position;
    facade.marquee(first, first, true);
    expect(facade.vm().selection).toEqual(['unit-01', 'unit-20']);
  });

  it('a double-click selects a unit’s role, then its flock once it has one', async () => {
    const { facade } = await setUp();
    facade.selectSquad('unit-01');
    expect(facade.vm().selection).toHaveLength(8);
    facade.clearSelection();
    selectTwelveAndFlock(facade);
    facade.clearSelection();
    facade.selectSquad('unit-01');
    expect(facade.vm().selection).toEqual(twelve);
  });

  it('a double-click on a fixed formation’s leader selects the whole formation', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(fixedId);
    facade.equip();
    facade.clearSelection();
    facade.selectSquad('unit-01');
    expect(facade.vm().selection).toEqual(twelve);
  });

  it('Escape’s intent clears the selection', async () => {
    const { facade } = await setUp();
    facade.select('unit-01');
    facade.clearSelection();
    expect(facade.vm().selection).toEqual([]);
  });

  it('the rows and the field show the same selection', async () => {
    const { facade } = await setUp();
    facade.toggle('unit-03');
    const row = facade.vm().rows.find(({ id }) => id === 'unit-03');
    expect(row?.selected).toBe(true);
    expect(facade.vm().rows.filter(({ selected }) => selected)).toHaveLength(1);
  });

  it('measures the selection, or everyone when nothing is selected', async () => {
    const { facade } = await setUp();
    const all = figure(facade, 'cohesionRadius')?.value;
    facade.select('unit-01');
    expect(figure(facade, 'cohesionRadius')?.value).toBe('0.0');
    facade.clearSelection();
    expect(figure(facade, 'cohesionRadius')?.value).toBe(all);
    expect(facade.vm().transport.selected).toBe(0);
  });
});

function selectTwelveAndFlock(facade: SceneFacade) {
  selectTwelve(facade);
  facade.chooseTool(flockId);
  facade.equip();
}

describe('equipping', () => {
  it('shows the definition, faces, parameters and preview arrows before applying', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(flockId);
    const inspector = facade.vm().inspector;
    expect(inspector?.definition).toContain('classic blend');
    expect(inspector?.params.map((param) => param.name)).toEqual([
      'separation-weight',
      'cohesion-weight',
      'velocity-match-weight',
    ]);
    expect(inspector?.preview?.units).toBe(12);
    expect(inspector?.preview?.quiet).toBe(false);
    expect(facade.vm().arrows).toHaveLength(12);
    expect(facade.vm().log.steps).toEqual([]);
  });

  it('flock on twelve units pulls them in with no collisions', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    const before = Number(figure(facade, 'cohesionRadius')?.value);
    facade.step(600);
    const after = Number(figure(facade, 'cohesionRadius')?.value);
    expect(after).toBeLessThan(before / 2);
    expect(figure(facade, 'collisions')?.value).toBe('0');
    expect(figure(facade, 'cohesionRadius')?.points).not.toBe('');
    expect(facade.vm().log.steps[0]).toMatchObject({ title: 'Flocking', units: 12 });
  });

  it('holds Apply back, with the reason, until the selection fits', async () => {
    const { facade } = await setUp();
    facade.chooseTool(flockId);
    expect(facade.vm().inspector).toMatchObject({ canApply: false, issue: { code: 'empty' } });
    facade.select('unit-01');
    expect(facade.vm().inspector).toMatchObject({
      canApply: false,
      issue: { code: 'too-few', min: 2 },
    });
    facade.select('unit-02', true);
    expect(facade.vm().inspector?.canApply).toBe(true);
  });

  it('says when a tool is waiting on an objective', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(arriveId);
    expect(facade.vm().inspector?.issue?.code).toBe('objective');
    facade.setObjective({ x: 90, y: 60 });
    expect(facade.vm().inspector?.issue).toBeNull();
  });

  it('a clicked objective and Arrive give a time to objective', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.setObjective({ x: 90, y: 60 });
    expect(figure(facade, 'timeToObjective')?.known).toBe(false);
    facade.chooseTool(arriveId);
    facade.equip();
    facade.step(1200);
    expect(figure(facade, 'timeToObjective')?.known).toBe(true);
    expect(facade.vm().objective).toBe('south-east');
  });

  it('fills the slot table from the cost table for a formation', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(twoLevelId, 1);
    const { inspector } = facade.vm();
    expect(inspector?.slots?.rows).toHaveLength(12);
    expect(inspector?.slots?.live).toBe(false);
    expect(inspector?.params[0].choices.find(({ chosen }) => chosen)?.label).toBe('Line');
    facade.equip();
    expect(facade.vm().formation).not.toBeNull();
    expect(facade.vm().inspector?.slots).toMatchObject({ live: true, placed: 0 });
  });

  it('counts units into their slots as they reach them', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(twoLevelId);
    facade.equip();
    facade.step(1200);
    expect(facade.vm().inspector?.slots?.placed).toBe(12);
  });

  it('a right-click sends the selected units, in one order', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.sendTo({ x: 90, y: 60 });
    expect(facade.vm().log.steps.map((step) => step.title)).toEqual(['Objective set', 'Arrive']);
    facade.step(1200);
    expect(figure(facade, 'timeToObjective')?.known).toBe(true);
  });

  it('a right-click sends a fixed formation’s leader, and its followers with it', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(fixedId);
    facade.equip();
    facade.sendTo({ x: 90, y: 60 });
    expect(facade.vm().log.steps.map((step) => step.title)).toEqual([
      'Fixed formations',
      'Objective set',
      'Arrive',
    ]);
    facade.step(1200);
    expect(figure(facade, 'timeToObjective')?.known).toBe(true);
  });

  it('a right-click leaves formed units to their anchor', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(twoLevelId);
    facade.equip();
    facade.sendTo({ x: 90, y: 60 });
    expect(facade.vm().log.steps.map((step) => step.title)).toEqual([
      'Two-level formation steering',
      'Objective set',
    ]);
  });

  it('choosing the chosen tool again puts it down', async () => {
    const { facade } = await setUp();
    facade.chooseTool(flockId);
    facade.chooseTool(flockId);
    expect(facade.vm().inspector).toBeNull();
  });
});

describe('live tuning', () => {
  it('a finished change reaches units already carrying the tool', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    expect(facade.vm().live).toBe(true);
    facade.setParam('separation-weight', 0);
    expect(facade.vm().log.steps[0].repeats).toBe(1);
    facade.commitParam();
    expect(facade.vm().log.steps).toHaveLength(1);
    expect(facade.vm().log.steps[0].repeats).toBe(2);
  });

  it('does not reach units that were not given the tool', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.toggle('unit-20');
    expect(facade.vm().live).toBe(false);
    facade.setParam('separation-weight', 0);
    facade.commitParam();
    expect(facade.vm().log.steps[0].repeats).toBe(1);
  });

  it('a pattern chosen on a live formation re-forms it at once', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(twoLevelId, 0);
    facade.equip();
    facade.chooseTool(twoLevelId, 2);
    expect(facade.vm().log.steps[0].repeats).toBe(2);
  });

  it('a pattern chosen after the tool was put down re-forms it too', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.chooseTool(twoLevelId, 0);
    facade.equip();
    facade.chooseTool(twoLevelId);
    facade.chooseTool(twoLevelId, 2);
    expect(facade.vm().log.steps[0].repeats).toBe(2);
  });

  it('opens a tool already on these units as they were given it', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.setParam('separation-weight', 0.5);
    facade.commitParam();
    facade.chooseTool(flockId);
    facade.chooseTool(flockId);
    expect(facade.vm().live).toBe(true);
    expect(facade.vm().inspector?.params[0]).toMatchObject({
      name: 'separation-weight',
      value: 0.5,
    });
  });

  it('opens at its defaults for units that were not given it', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.setParam('separation-weight', 0.5);
    facade.commitParam();
    facade.chooseTool(flockId);
    facade.toggle('unit-20');
    facade.chooseTool(flockId);
    expect(facade.vm().inspector?.params[0].value).toBe(2);
  });

  it('is no longer live after a restart, until the step has run again', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.restart();
    expect(facade.vm().live).toBe(false);
    facade.setParam('separation-weight', 0);
    facade.commitParam();
    expect(facade.vm().log.steps[0].repeats).toBe(1);
  });
});

describe('the frame loop', () => {
  it('changes the view model at most once per driver frame, however many steps fell due', async () => {
    const { facade, kit } = await setUp();
    selectTwelveAndFlock(facade);
    facade.play();
    // The text layer is drawn once for every sample published, which is the one per-frame write.
    const published = vi.spyOn(TextSceneRenderer.prototype, 'draw');
    let before = facade.vm();
    for (let frame = 0; frame < 60; frame += 1) {
      published.mockClear();
      kit.clock.tick(4);
      expect(published.mock.calls.length).toBeLessThanOrEqual(1);
      const after = facade.vm();
      if (published.mock.calls.length === 0) expect(after).toBe(before);
      before = after;
    }
    published.mockRestore();
  });

  it('samples a running scene rather than publishing every frame', async () => {
    const { facade, kit } = await setUp();
    selectTwelveAndFlock(facade);
    facade.play();
    const seen = new Set<number>();
    for (let frame = 0; frame < 60; frame += 1) {
      kit.clock.tick();
      seen.add(facade.vm().transport.frameNo);
    }
    expect(seen.size).toBeLessThanOrEqual(11);
  });

  it('paints every frame through its own stream', async () => {
    const { facade } = await setUp();
    const painted: number[] = [];
    const subscription = facade.frames$.subscribe((frame) => painted.push(frame.frameNo));
    facade.step(3);
    subscription.unsubscribe();
    expect(painted).toEqual([0, 3]);
  });

  it('does not start on its own under reduced motion', async () => {
    const { facade } = await setUp({ reducedMotion: true });
    selectTwelveAndFlock(facade);
    expect(facade.vm().transport.playing).toBe(false);
    expect(facade.vm().awaitingRun).toBe(true);
  });

  it('starts when a step is applied otherwise, and stops when everything is at rest', async () => {
    const { facade, kit } = await setUp({ reducedMotion: false });
    selectTwelve(facade);
    facade.setObjective({ x: 60, y: 40 });
    facade.chooseTool(arriveId);
    facade.equip();
    expect(facade.vm().transport.playing).toBe(true);
    for (let frame = 0; frame < 900 && facade.vm().transport.playing; frame += 1) kit.clock.tick();
    expect(facade.vm().transport.playing).toBe(false);
  });

  it.each([2, 0])(
    'keeps a settled formation running while needs rise with rest rate %i',
    async (rate) => {
      const { facade, kit } = await setUp({ reducedMotion: false });
      selectTwelve(facade);
      facade.chooseTool('aifg-a:346');
      facade.setParam('rest-rate', rate);
      facade.equip();
      facade.chooseTool(twoLevelId);
      facade.equip();
      const group = () => lastFrame(facade).units.filter((u) => u.needs);
      for (let tick = 0; tick < 1000; tick++) kit.clock.tick();
      expect(facade.vm().inspector?.slots?.placed).toBe(12);
      expect(facade.vm().transport.playing).toBe(true);
      const settled = group();
      expect(settled).toHaveLength(12);
      kit.clock.tick();
      for (const [index, unit] of group().entries()) {
        expect(unit.position).toEqual(settled[index].position);
        const before = settled[index].needs;
        assert.exists(before);
        expect(unit.needs?.fun).toBeGreaterThan(before.fun);
      }
      for (let tick = 0; tick < 2100 && facade.vm().transport.playing; tick++) kit.clock.tick();
      expect(facade.vm().transport.playing).toBe(false);
      for (const [index, unit] of group().entries()) {
        expect(unit.needs).toEqual({
          food: 100,
          fun: 100,
          company: 100,
          rest: rate === 0 ? settled[index].needs?.rest : 100,
        });
      }
    },
    20000,
  );

  it('starts an errand on the tick after Add wakes a resting page', async () => {
    const { facade, kit } = await setUp({ reducedMotion: false });
    facade.toggle(ids[0]);
    facade.chooseTool('aifg-a:346');
    facade.equip();
    for (let tick = 0; tick < 3100 && facade.vm().transport.playing; tick++) kit.clock.tick();
    expect(facade.vm().transport.playing).toBe(false);
    expect(lastFrame(facade).units[0].needs?.food).toBe(100);
    facade.addProp('cookfire');
    expect(facade.vm().transport.playing).toBe(true);
    kit.clock.tick();
    expect(lastFrame(facade).units[0].errand?.need).toBe('food');
  });

  it('shows the slot table while a formation sorts itself, not only once it stops', async () => {
    const { facade, kit } = await setUp({ reducedMotion: false });
    selectTwelve(facade);
    facade.chooseTool(twoLevelId);
    facade.equip();
    expect(facade.vm().transport.playing).toBe(true);
    for (let frame = 0; frame < 30; frame += 1) kit.clock.tick();
    expect(facade.vm().inspector?.slots?.rows).toHaveLength(12);
    expect(facade.vm().inspector?.preview).toBeNull();
    expect(facade.vm().arrows).toEqual([]);
  });

  it('keeps one empty arrow list while playing, so the painter is not asked to repaint', async () => {
    const { facade, kit } = await setUp({ reducedMotion: false });
    selectTwelveAndFlock(facade);
    const { arrows } = facade.vm();
    for (let frame = 0; frame < 30; frame += 1) kit.clock.tick();
    expect(facade.vm().arrows).toBe(arrows);
  });

  it('holds still at idle: Step advances, and nothing else does', async () => {
    const { facade } = await setUp();
    expect(facade.vm().transport.frameNo).toBe(0);
    facade.step();
    expect(facade.vm().transport.frameNo).toBe(1);
  });
});

describe('a session with motion on', () => {
  // Both journeys keep a 3,600-frame settlement bound while the comparison replays 600 more.
  it('goes from flock to compare, stopping by itself once the group has arrived', async () => {
    const { facade, kit } = await setUp({ reducedMotion: false });
    const run = (frames: number) => {
      for (let frame = 0; frame < frames; frame += 1) kit.clock.tick();
    };
    const runToRest = () => {
      for (let frame = 0; frame < 3600 && facade.vm().transport.playing; frame += 1)
        kit.clock.tick();
      expect(facade.vm().transport.playing).toBe(false);
    };

    selectTwelve(facade);
    const scattered = Number(figure(facade, 'cohesionRadius')?.value);
    facade.chooseTool(flockId);
    facade.equip();
    expect(facade.vm().transport.playing).toBe(true);
    run(300);
    expect(Number(figure(facade, 'cohesionRadius')?.value)).toBeLessThan(scattered / 2);
    expect(figure(facade, 'collisions')?.value).toBe('0');

    facade.sendTo({ x: 80, y: 50 });
    runToRest();
    expect(figure(facade, 'timeToObjective')?.known).toBe(true);
    expect(figure(facade, 'collisions')?.value).toBe('0');

    facade.clearSelection();
    for (const id of ids.slice(12)) facade.toggle(id);
    facade.chooseTool(twoLevelId, 0);
    expect(facade.vm().inspector?.slots).toMatchObject({ live: false });
    facade.equip();
    run(30);
    expect(facade.vm().inspector?.slots?.live).toBe(true);
    expect(facade.vm().inspector?.slots?.placed).toBeLessThan(8);
    runToRest();
    expect(facade.vm().inspector?.slots?.placed).toBe(8);

    facade.compare();
    expect(facade.vm().trial?.firstDivergence).not.toBeNull();
    expect(facade.vm().transport.playing).toBe(true);
  }, 20_000);
});

describe('runs', () => {
  it('reproduces the same frames from one seed and one step list', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.step(120);
    const first = figure(facade, 'cohesionRadius')?.value;
    facade.restart();
    expect(facade.vm().transport.frameNo).toBe(0);
    facade.step(120);
    expect(figure(facade, 'cohesionRadius')?.value).toBe(first);
  });

  it('a live run hashes the same as its replay of the same steps', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.setObjective({ x: 90, y: 60 });
    facade.step(20);
    facade.chooseTool(arriveId);
    facade.equip();
    facade.step(100);
    facade.chooseTool(twoLevelId);
    facade.equip();
    facade.step(180);
    const live = lastFrame(facade);
    const steps = TestBed.inject(SceneStore).steps();
    expect(hashFrame(live)).toBe(hashFrame(frameOf(runBranch(sceneTwenty, steps, 300)[300])));
  });

  it('a step made on the frame a replay is due to apply one replays in that order', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.setObjective({ x: 90, y: 60 });
    facade.chooseTool(arriveId);
    facade.equip();
    facade.step(100);
    facade.chooseTool(twoLevelId);
    facade.equip();
    facade.step(40);
    facade.compare();
    expect(facade.vm().transport.frameNo).toBe(100);
    facade.chooseTool(arriveId);
    facade.setParam('slow-radius', 20);
    facade.equip();
    facade.step(60);
    const live = lastFrame(facade);
    const steps = TestBed.inject(SceneStore).steps();
    expect(steps.at(-1)?.at).toBe(100);
    expect(hashFrame(live)).toBe(hashFrame(frameOf(runBranch(sceneTwenty, steps, 160)[160])));
  });

  it('restart keeps the composition; clear puts it down', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.restart();
    expect(facade.vm().log.steps).toHaveLength(1);
    facade.clear();
    expect(facade.vm().log.steps).toEqual([]);
    expect(facade.vm().transport.frameNo).toBe(0);
  });

  it('feel reseeds a run and says so by the seed shown', async () => {
    const { facade } = await setUp();
    const { seed } = facade.vm().transport;
    facade.restart();
    expect(facade.vm().transport.seed).toBe(seed);
    facade.toggleFeel();
    expect(facade.vm().transport.feel).toBe(true);
    facade.restart();
    expect(facade.vm().transport.seed).not.toBe(seed);
  });
});

describe('trials', () => {
  function equipAt(facade: SceneFacade, frames: number) {
    facade.step(frames);
    selectTwelveAndFlock(facade);
  }

  it('marks the first divergence on the frame after the equip', async () => {
    const { facade } = await setUp();
    equipAt(facade, 30);
    facade.compare();
    expect(facade.vm().trial?.firstDivergence).toBe(31);
  });

  it('draws two series per metric and the marker on each', async () => {
    const { facade } = await setUp();
    equipAt(facade, 30);
    facade.compare();
    const series = facade.vm().trial?.series ?? [];
    expect(series.map(({ id }) => id)).toContain('cohesionRadius');
    for (const line of series) {
      expect(line.before).not.toBe('');
      expect(line.after).not.toBe('');
      expect(line.marker).not.toBeNull();
    }
  });

  it('goes back to the split and shows the other branch as a ghost', async () => {
    const { facade } = await setUp();
    equipAt(facade, 30);
    facade.step(200);
    facade.compare();
    expect(facade.vm().transport.frameNo).toBe(30);
    expect(facade.vm().ghostFrames[0]).toMatchObject({ frameNo: 30 });
    expect(facade.vm().ghostFrames[0].units).toHaveLength(20);
    facade.step(120);
    expect(figure(facade, 'cohesionRadius')).toBeDefined();
  });

  it('compares the ten seconds after the split, however long the run has gone on', async () => {
    const { facade } = await setUp();
    equipAt(facade, 30);
    facade.step(6000);
    facade.compare();
    expect(facade.vm().ghostFrames).toHaveLength(601);
    expect(facade.vm().ghostFrames.at(-1)?.frameNo).toBe(630);
    expect(facade.vm().trial?.firstDivergence).toBe(31);
  });

  it('compares from a fork when one was made', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.step(10);
    facade.fork();
    facade.chooseTool('aifg-a:125');
    facade.equip();
    facade.compare();
    expect(facade.vm().trial?.firstDivergence).toBe(11);
  });

  it('keeps a trial with the composition', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.compare();
    facade.keepTrial();
    expect(facade.vm().trial).toBeNull();
    expect(facade.vm().ghostFrames).toEqual([]);
    expect(facade.vm().log.kept).toBe(1);
  });

  it('closing a trial keeps nothing', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.compare();
    facade.closeTrial();
    expect(facade.vm().log.kept).toBe(0);
  });

  it('has nothing to compare until a tool has been applied', async () => {
    const { facade } = await setUp();
    expect(facade.vm().transport.canCompare).toBe(false);
    facade.setObjective({ x: 10, y: 10 });
    expect(facade.vm().transport.canCompare).toBe(false);
    facade.compare();
    expect(facade.vm().trial).toBeNull();
  });
});

describe('compositions', () => {
  it('export then import yields an equal state', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.step(5);
    facade.note('pulls together');
    const exported = facade.exportJson();
    const steps = facade.vm().log.steps;
    facade.clear();
    facade.importJson(exported);
    expect(facade.vm().log.steps).toEqual(steps);
    expect(facade.vm().note).toBe('pulls together');
    expect(facade.exportJson()).toBe(exported);
  });

  it('refuses text that is not a composition, in words', async () => {
    const { facade } = await setUp();
    facade.importJson('{"not":"this"}');
    expect(facade.vm().notice).toEqual({ code: 'import-failed' });
    facade.importJson('nonsense');
    expect(facade.vm().notice).toEqual({ code: 'import-failed' });
  });

  it('refuses a composition of another scene, and numbers the engine could not run', async () => {
    const { facade } = await setUp();
    const steps = [flockStep(0)];
    facade.importJson(encodeExport({ ...importedComposition(steps), sceneId: 'another' }));
    expect(facade.vm().notice).toEqual({ code: 'import-failed' });
    facade.importJson(
      encodeExport(importedComposition([{ ...flockStep(0), params: { 'time-to-target': 0 } }])),
    );
    expect(facade.vm().notice).toEqual({ code: 'import-failed' });
    expect(facade.vm().log.steps).toEqual([]);
  });

  it('forgets a failed import once the field has moved on', async () => {
    const { facade } = await setUp();
    facade.importJson('nonsense');
    facade.clear();
    expect(facade.vm().notice).toBeNull();
  });

  it('shows the refusal when an imported step’s kind is not one the engine runs', async () => {
    const { facade } = await setUp();
    facade.importJson(encodeExport(importedComposition([unrunnable(0)])));
    facade.step(1);
    expect(facade.vm().refusal).toMatchObject({
      code: 'uninterpreted',
      kind: 'ground.influence',
    });
  });

  it.each([
    ['the same frame as a good step', [unrunnable(0), flockStep(0)]],
    ['the frame before a good step', [unrunnable(5), flockStep(6)]],
  ])('keeps a refusal in view after %s', async (_label, steps) => {
    const { facade } = await setUp();
    facade.importJson(encodeExport(importedComposition(steps)));
    facade.step(60);
    expect(facade.vm().refusal?.kind).toBe('ground.influence');
  });

  it('forgets a refusal once the operator has made a step of their own', async () => {
    const { facade } = await setUp();
    facade.importJson(encodeExport(importedComposition([unrunnable(0)])));
    facade.step(1);
    selectTwelveAndFlock(facade);
    expect(facade.vm().refusal).toBeNull();
  });

  it('saves under its own key, finds it on the next load, and writes nothing else', async () => {
    const { facade, kit } = await setUp();
    selectTwelveAndFlock(facade);
    facade.note('keep this');
    facade.save();
    TestBed.tick();
    expect(kit.store.writes.length).toBeGreaterThan(0);
    for (const { key } of kit.store.writes) expect(key.startsWith(storageKey)).toBe(true);
    const saved = kit.store.values.get(storageKey) ?? '';

    TestBed.resetTestingModule();
    const next = await setUp({}, undefined, saved);
    expect(next.facade.vm().log.compositions).toMatchObject([
      { title: 'Flocking', steps: 1, note: 'keep this' },
    ]);
  });

  it('a save keeps what another tab saved, and playing writes nothing over it', async () => {
    const { facade, kit } = await setUp();
    selectTwelveAndFlock(facade);
    facade.save();
    TestBed.tick();
    const stored = JSON.parse(kit.store.values.get(storageKey) ?? '');
    const theirs = { ...stored.compositions[0], id: 'composition-2', title: 'Theirs' };
    kit.store.values.set(
      storageKey,
      JSON.stringify({ ...stored, compositions: [...stored.compositions, theirs] }),
    );

    facade.step(30);
    facade.note('still playing');
    TestBed.tick();
    expect(kit.store.writes).toHaveLength(1);

    facade.save();
    TestBed.tick();
    const saved = JSON.parse(kit.store.values.get(storageKey) ?? '');
    expect(saved.compositions.map(({ id }: Composition) => id)).toEqual([
      'composition-1',
      'composition-2',
      'composition-3',
    ]);
  });

  it('keeps a composition only this tab holds when a failed save is followed by another', async () => {
    let full = true;
    const values = new Map<string, string>();
    const storage = {
      getItem: (name: string) => values.get(name) ?? null,
      setItem: (name: string, value: string) => {
        if (full) throw new Error('quota');
        values.set(name, value);
      },
      removeItem: (name: string) => {
        values.delete(name);
      },
    };
    const { facade } = await setUp({ storage });
    selectTwelveAndFlock(facade);
    facade.save();
    TestBed.tick();
    expect(facade.vm().notice).toEqual({ code: 'save-failed' });
    full = false;
    facade.save();
    TestBed.tick();
    expect(facade.vm().notice).toBeNull();
    expect(facade.vm().log.compositions).toHaveLength(2);
    expect(JSON.parse(values.get(storageKey) ?? '').compositions).toHaveLength(2);
  });

  it('reports a failed save after arriving on an unknown scene', async () => {
    const storage = {
      getItem: () => null,
      setItem: () => {
        throw new Error('quota');
      },
      removeItem: () => undefined,
    };
    const { facade } = await setUp({ storage }, '/?scene=missing');
    expect(facade.vm().notice?.code).toBe('unknown-scene');
    selectTwelveAndFlock(facade);
    facade.save();
    TestBed.tick();
    expect(facade.vm().notice?.code).toBe('save-failed');
    await TestBed.inject(Router).navigateByUrl('/?scene=another-missing');
    TestBed.tick();
    expect(facade.vm().notice).toEqual({ code: 'unknown-scene', id: 'another-missing' });
  });

  it('gives a new composition an id no restored one has', async () => {
    const stored = JSON.stringify({
      version: 1,
      compositions: [
        { ...importedComposition([flockStep(0)]), id: 'composition-1' },
        { id: 'unreadable' },
        { ...importedComposition([flockStep(0)]), id: 'composition-3' },
      ],
    });
    const { facade } = await setUp({}, undefined, stored);
    selectTwelveAndFlock(facade);
    facade.save();
    TestBed.tick();
    expect(facade.vm().log.compositions.map(({ id }) => id)).toEqual([
      'composition-1',
      'composition-3',
      'composition-4',
    ]);
  });

  it('reports a seeking group as still on its way, not as there, while it gathers', async () => {
    const { facade } = await setUp();
    for (const id of ids) facade.toggle(id);
    facade.setObjective({ x: 59, y: 41 });
    facade.chooseTool('aifg-a:110');
    facade.equip();
    facade.step(1);
    expect(figure(facade, 'timeToObjective')?.known).toBe(false);
  });

  it('opens a saved composition from its own seed', async () => {
    const { facade } = await setUp();
    selectTwelveAndFlock(facade);
    facade.step(60);
    const expected = figure(facade, 'cohesionRadius')?.value;
    facade.save();
    facade.clear();
    facade.open('composition-1');
    facade.step(60);
    expect(figure(facade, 'cohesionRadius')?.value).toBe(expected);
  });

  it('cannot save an empty composition', async () => {
    const { facade, kit } = await setUp();
    facade.save();
    TestBed.tick();
    expect(kit.store.writes).toEqual([]);
    expect(facade.vm().transport.canSave).toBe(false);
  });

  it('writes nothing to storage just by opening and playing', async () => {
    const { facade, kit } = await setUp();
    selectTwelveAndFlock(facade);
    facade.step(30);
    TestBed.tick();
    expect(kit.store.writes).toEqual([]);
  });

  it.each([
    ['does not parse', '{broken'],
    ['has an older shape', JSON.stringify({ saved: [{ steps: [] }] })],
  ])('yields the idle twenty when the stored value %s', async (_label, stored) => {
    const { facade, kit } = await setUp({}, undefined, stored);
    expect(facade.vm().rows).toHaveLength(20);
    expect(facade.vm().transport.frameNo).toBe(0);
    expect(facade.vm().log.compositions).toEqual([]);
    expect(facade.vm().notice).toEqual({ code: 'stored-ignored' });
    expect(kit.store.values.get(storageKey)).toBe(stored);
    expect(kit.store.writes).toEqual([]);
  });
});

describe('the coach', () => {
  it('walks from the first selection to the first comparison', async () => {
    const { facade } = await setUp();
    expect(facade.vm().coach).toBe('select');
    selectTwelve(facade);
    expect(facade.vm().coach).toBe('tool');
    facade.chooseTool(flockId);
    expect(facade.vm().coach).toBe('apply');
    facade.equip();
    expect(facade.vm().coach).toBe('send');
    facade.sendTo({ x: 90, y: 60 });
    expect(facade.vm().coach).toBe('form');
    facade.chooseTool(twoLevelId);
    facade.equip();
    expect(facade.vm().coach).toBe('tune');
    facade.compare();
    expect(facade.vm().coach).toBeNull();
  });
});

describe('labels', () => {
  it('reads a unit by its lifecycle role, and by its UIFA role when switched', async () => {
    const { facade } = await setUp();
    const { label } = facade.vm().rows[0];
    expect(label).toBe(sceneTwenty.units[0].labels['lifecycle']);
    facade.setLabelSet('uifa');
    expect(facade.vm().rows[0].label).toBe(sceneTwenty.units[0].labels['uifa']);
  });

  it('the text layer opens for reduced motion and for the keyboard', async () => {
    const reduced = await setUp({ reducedMotion: true });
    expect(reduced.facade.vm().textLayerOpen).toBe(true);
    TestBed.resetTestingModule();
    const motion = await setUp({ reducedMotion: false });
    expect(motion.facade.vm().textLayerOpen).toBe(false);
    motion.facade.noteKeyboard();
    expect(motion.facade.vm().textLayerOpen).toBe(true);
  });

  it('offers the nine places an objective can be set by keyboard', async () => {
    const { facade } = await setUp();
    expect(facade.vm().objectiveRegions).toHaveLength(9);
    expect(facade.vm().objectiveRegions[0].id).toBe('north-west');
    facade.setObjective(facade.vm().objectiveRegions[8].point);
    expect(facade.vm().objective).toBe('south-east');
  });
});

describe('the field', () => {
  const aStarId = 'aifg-a:222';
  const wallStep = (at: number, params: Record<string, number>) => ({
    at,
    toolId: 'field.wall',
    kind: 'field.wall',
    selection: [],
    params: { x1: 60, y1: 10, x2: 60, y2: 30, thickness: 1, ...params },
  });

  it('never makes a field edit the store could not read back', async () => {
    const { facade } = await setUp();
    facade.placeObstacle({ x: 40, y: 40 });
    facade.editShape(1, { name: 'radius', value: -0.5 });
    const radius = facade.vm().field.shapes[0].values.find(({ name }) => name === 'radius');
    expect(radius?.value).toBe(3);
    const exported = facade.exportJson();
    facade.clear();
    facade.importJson(exported);
    expect(facade.vm().notice).toBeNull();
    expect(facade.vm().field.shapes).toHaveLength(0);
    facade.step(1);
    expect(facade.vm().field.shapes).toHaveLength(1);
  });

  it('numbers a new shape past every shape the composition draws, later steps included', async () => {
    const { facade } = await setUp();
    facade.importJson(encodeExport(importedComposition([wallStep(100, { shape: 1 })])));
    facade.step(5);
    facade.placeObstacle({ x: 30, y: 60 });
    facade.step(100);
    expect(facade.vm().field.shapes.map(({ shape, kind }) => [shape, kind])).toEqual([
      [1, 'wall'],
      [2, 'obstacle'],
    ]);
  });

  it('reads the original layers record with both new layers on', async () => {
    const kit = provideSceneFacadeTestKit({ tools: bundled });
    const options = { placement: 'push', size: 2, stay: 48 };
    kit.store.values.set(
      'dotln-angular.scene.layers',
      JSON.stringify({ version: 1, numbers: false, health: true, options }),
    );
    TestBed.configureTestingModule({ providers: [...kit.providers] });
    const display = TestBed.inject(SceneFacade).display;
    expect(display.enabled()).toEqual(new Set(['health', 'needs', 'errands']));
    expect(display.options()).toEqual(options);
    display.setLayer('errands', false);
    TestBed.tick();
    expect(JSON.parse(kit.store.values.get('dotln-angular.scene.layers') ?? '{}')).toMatchObject({
      version: 2,
      needs: true,
      errands: false,
      numbers: false,
      health: true,
      options,
    });
  });

  it('opens Camp with characters and remembers an explicit choice across scenes', async () => {
    const { facade } = await setUp();
    expect(facade.layers().has('figures')).toBe(false);
    facade.openScene('camp');
    expect(facade.layers().has('figures')).toBe(true);
    facade.display.setLayer('figures', false);
    expect(facade.layers().has('figures')).toBe(false);
    facade.display.setLayer('figures', true);
    facade.openScene('the-twenty');
    expect(facade.layers().has('figures')).toBe(true);
  });

  it('reserves an unnumbered wall due on this tick before adding a prop', async () => {
    const { facade } = await setUp({ reducedMotion: true });
    facade.importJson(
      encodeExport(importedComposition([wallStep(0, { places: 0, 'utility-power': 0 })])),
    );
    expect(facade.vm().notice).toBeNull();
    facade.addProp('cookfire');
    expect(lastFrame(facade).geometry.walls[0].shape).toBe(1);
    expect(lastFrame(facade).props[0].shape).toBe(2);
    facade.removeShape(2);
    expect(lastFrame(facade).geometry.walls).toHaveLength(1);
    expect(lastFrame(facade).props).toHaveLength(0);
  });

  it('preserves implicit shape numbers when removing a wall before a future prop', async () => {
    const { facade } = await setUp({ reducedMotion: true });
    const steps: Composition['steps'] = [
      wallStep(0, { shape: 2 }),
      { at: 0, toolId: 'aifg-a:346', kind: 'mind.goals', selection: [twelve[0]], params: {} },
      wallStep(5, {}),
      {
        at: 10,
        toolId: 'field.prop',
        kind: 'field.prop',
        selection: [],
        params: { prop: 0, shape: 1 },
      },
    ];
    facade.importJson(encodeExport(importedComposition(steps)));
    expect(facade.vm().notice).toBeNull();
    expect(lastFrame(facade).geometry.walls[0].shape).toBe(2);
    facade.removeShape(2);
    expect(lastFrame(facade).geometry.walls).toHaveLength(0);
    const copy = facade.exportJson();
    facade.clear();
    facade.importJson(copy);
    expect(facade.vm().notice).toBeNull();
    facade.step(10);
    expect(lastFrame(facade).geometry.walls.map((wall) => wall.shape)).toEqual([3]);
    expect(lastFrame(facade).props[0].shape).toBe(1);
  });

  it('shows the earlier wall on its live tick even before the first prop', async () => {
    const { facade } = await setUp({ reducedMotion: true });
    facade.step(2);
    facade.addWall();
    const geometry = lastFrame(facade).geometry;
    expect(geometry.walls).toHaveLength(1);
    facade.step(2);
    facade.addProp('cookfire');
    facade.select(twelve[0]);
    facade.chooseTool('aifg-a:346');
    facade.equip();
    const copy = facade.exportJson();
    facade.clear();
    facade.importJson(copy);
    facade.step(2);
    expect(lastFrame(facade).geometry).toEqual(geometry);
    expect(lastFrame(facade).props).toHaveLength(0);
  });

  it('replays the live frame of a prop edit, including a paused import', async () => {
    const { facade } = await setUp({ reducedMotion: true });
    facade.step(3);
    facade.addProp('bench');
    const live = hashFrame(lastFrame(facade));
    const copy = facade.exportJson();
    facade.clear();
    facade.importJson(copy);
    facade.step(3);
    expect(hashFrame(lastFrame(facade))).toBe(live);
  });

  it('rejects an imported prop with the number of a wall, in replay order', async () => {
    const { facade } = await setUp({ reducedMotion: true });
    const prop = {
      kind: 'field.prop',
      toolId: 'field.prop',
      selection: [],
      at: 4,
      params: { prop: 0, shape: 1 },
    };
    facade.importJson(encodeExport(importedComposition([prop, wallStep(3, {})])));
    expect(facade.vm().notice?.code).toBe('import-failed');
    facade.importJson(
      encodeExport(
        importedComposition([
          prop,
          wallStep(3, {}),
          { kind: 'field.clear', toolId: 'field.clear', selection: [], at: 3, params: {} },
        ]),
      ),
    );
    expect(facade.vm().notice).toBeNull();
    facade.step(4);
    expect(lastFrame(facade).props[0].shape).toBe(1);
  });

  it.each([3.0000001, 3.040284160586509])(
    'marks a prop edit in Compare on its live frame before anyone moves at %s',
    async (duration) => {
      const { facade } = await setUp({ reducedMotion: true });
      facade.addProp('cookfire');
      facade.step(5);
      facade.fork();
      facade.editShape(1, { name: 'use-seconds', value: duration });
      expect(lastFrame(facade).props[0].useSeconds).toBe(duration);
      facade.compare();
      expect(facade.vm().trial?.firstDivergence).toBe(5);
    },
  );

  it('numbers a new prop past every shape the composition draws and records its true tick', async () => {
    const { facade } = await setUp();
    facade.importJson(encodeExport(importedComposition([wallStep(100, { shape: 7 })])));
    facade.step(5);
    facade.placeProp('cookfire', { x: 14, y: 23 });
    expect(lastFrame(facade).props[0]).toMatchObject({ shape: 8, position: { x: 14, y: 23 } });
    expect(JSON.parse(facade.exportJson()).composition.steps).toContainEqual(
      expect.objectContaining({ kind: 'field.prop', at: 5 }),
    );
    facade.addProp('bench');
    expect(lastFrame(facade).props[1].shape).toBe(9);
    facade.removeShape(9);
    facade.editShape(8, { name: 'places', value: 1 });
    facade.editShape(8, { name: 'use-seconds', value: 1.5 });
    facade.editShape(8, { name: 'places', value: 0 });
    facade.editShape(8, { name: 'use-seconds', value: 0.01 });
    expect(lastFrame(facade).props[0]).toMatchObject({ places: 1, useSeconds: 1.5 });
    facade.removeShape(8);
    expect(lastFrame(facade).props).toEqual([]);
  });

  it('replays prop and mind steps through a page transfer', async () => {
    const { facade } = await setUp({ reducedMotion: true });
    selectTwelve(facade);
    facade.chooseTool('aifg-a:346');
    facade.equip();
    facade.addProp('cookfire');
    const copy = facade.exportJson();
    const sample = () =>
      Array.from({ length: 12 }, () => {
        facade.step(45);
        return hashFrame(lastFrame(facade));
      });
    const before = sample();
    expect(lastFrame(facade).units.some((u) => u.needs)).toBe(true);
    facade.clear();
    facade.importJson(copy);
    expect(sample()).toEqual(before);
  });

  const unsafeProps: Record<string, number>[] = [
    { prop: 4 },
    { places: 0 },
    { 'use-seconds': 0.05 },
  ];
  it.each(unsafeProps)('refuses an unsafe prop import %o', async (invalid) => {
    const { facade } = await setUp();
    facade.importJson(
      encodeExport(
        importedComposition([
          {
            kind: 'field.prop',
            toolId: 'field.prop',
            selection: [],
            at: 0,
            params: { prop: 0, ...invalid },
          },
        ]),
      ),
    );
    expect(facade.vm().notice?.code).toBe('import-failed');
  });

  it('edits a shape from the numbers it has, not the rounded ones the list shows', async () => {
    const { facade } = await setUp();
    facade.importJson(encodeExport(importedComposition([wallStep(0, { y1: 10.25, shape: 1 })])));
    facade.step(1);
    facade.editShape(1, { name: 'x2', value: 62 });
    const [wall] = lastFrame(facade).geometry.walls;
    expect([wall.from.y, wall.to.x]).toEqual([10.25, 62]);
  });

  it('logs taking one shape away apart from clearing the field', async () => {
    const { facade } = await setUp();
    facade.placeObstacle({ x: 30, y: 60 });
    facade.removeShape(1);
    facade.clearField();
    expect(facade.vm().log.steps.map(({ title }) => title)).toEqual([
      'Obstacle placed',
      'Shape removed',
      'Field cleared',
    ]);
  });

  it('shades the search the inspector reads, and only while a path tool is chosen', async () => {
    const { facade } = await setUp();
    selectTwelve(facade);
    facade.setObjective({ x: 100, y: 40 });
    facade.chooseTool(aStarId);
    expect(facade.vm().search).toBeNull();
    facade.toggleSearch();
    expect(facade.vm().search?.expansions).toBeGreaterThan(0);
    facade.equip();
    expect(facade.vm().search?.expansions).toBe(facade.vm().inspector?.routes?.expansions);
    facade.chooseTool(flockId);
    expect(facade.vm().search).toBeNull();
  });

  it('reads A*’s heuristics in words', async () => {
    const { facade } = await setUp();
    facade.chooseTool(aStarId);
    const heuristic = facade.vm().inspector?.params.find(({ name }) => name === 'heuristic');
    expect(heuristic?.choices.map(({ label }) => label)).toEqual([
      'zero',
      'Manhattan',
      'Euclidean',
      'octile',
    ]);
  });

  it('keeps the replayed search on the field and in the inspector until a paused path edit', async () => {
    const { facade } = await setUp();
    const store = TestBed.inject(SceneStore);
    facade.select(ids[0]);
    facade.chooseTool(aStarId);
    facade.setObjective({ x: 100, y: 40 });
    facade.step(8);
    facade.equip();
    const steps = store.steps();
    const path = steps[1];

    facade.restart();
    facade.toggleSearch();
    facade.step(1);
    expect(lastFrame(facade).routes).toHaveLength(0);
    expect(facade.vm().search?.expansions).toBeGreaterThan(0);
    expect(facade.vm().inspector?.routes).toMatchObject({
      live: false,
      expansions: facade.vm().search?.expansions,
    });

    facade.play();
    for (let tick = 0; tick < 90; tick++) facade.step();
    const recorded = lastFrame(facade).routes[0].search;
    expect(recorded).not.toBeNull();
    expect(facade.vm().search).toEqual(recorded);
    expect(facade.vm().inspector?.routes).toMatchObject({
      live: true,
      expansions: recorded?.expansions,
    });

    facade.pause();
    const { simulation } = advanceRun(startRun(sceneTwenty, steps), lastFrame(facade).frameNo);
    const unapplied = previewStep(simulation, path).routes[0].route.search;
    expect(unapplied?.closed).not.toEqual(recorded?.closed);
    expect(facade.vm().search).toEqual(recorded);
    expect(facade.vm().inspector?.routes?.live).toBe(true);

    facade.setParam('heuristic', 0);
    facade.commitParam();
    const edited = previewStep(simulation, { ...path, params: { heuristic: 0 } }).routes[0].route
      .search;
    expect(edited?.expansions).not.toBe(recorded?.expansions);
    expect(facade.vm().search).toEqual(edited);
    expect(facade.vm().inspector?.routes).toMatchObject({
      live: false,
      expansions: edited?.expansions,
    });
    facade.selectOnField(ids[0], false);
    expect(facade.vm().search).toEqual(edited);
    expect(facade.vm().inspector?.routes).toMatchObject({
      live: false,
      expansions: edited?.expansions,
    });
    expect(lastFrame(facade).routes[0].search).toEqual(recorded);
    expect(store.steps()).toEqual(steps);
  });
});
