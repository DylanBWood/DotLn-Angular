import { DestroyRef, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Dispatcher } from '@ngrx/signals/events';
import { of } from 'rxjs';

import { BasePaths } from '@dotln-angular/core';
import { scenePageEvents } from '@dotln-angular/events';
import { type Best, CourseStore } from '@dotln-angular/scene-data-access';
import {
  type AttemptResult,
  type Course,
  judgmentOf,
  rolledCourse,
  type SceneFrame,
  type Setup,
} from '@dotln-angular/scene-engine';

import { SceneClockDriverToken } from '../clock/scene-clock';
import { playable } from '../courses/ladder';
import {
  cardOf,
  changed,
  curveOf,
  deckOf,
  type Edit,
  type Focus,
  type Knob,
  marksOf,
  samplesOf,
  sparkline,
} from '../mappers/course-mapper';
import type { SceneTool } from '../mappers/tool-mapper';
import {
  type Attempt,
  attempt,
  courseKey,
  type Drawing,
  type Request,
} from '../models/attempt-runner';
import {
  SceneAttemptRunnerToken,
  SceneDefinitionToken,
  SceneDemosToken,
  SceneLadderToken,
  SceneReducedMotionToken,
  SceneSeedSourceToken,
} from '../models/scene-tokens';
import { AttemptLedger, starts } from './attempt-ledger';
import { SceneLayers } from './scene-layers';
import { sceneShelf } from './scene-shelf';
import { SceneTools } from './scene-tools';

interface Standing {
  best: Best | null;
  confirming: boolean;
  earlier: boolean;
  lostDeck: boolean;
  lostBest: boolean;
  figures: number[];
}
interface AttemptFrame {
  attempt: Attempt;
  drawing?: Drawing;
  held?: SceneFrame;
}
interface Shown extends AttemptFrame {
  drawing: Drawing;
}
interface Preview {
  attempt: Attempt;
  tick: number;
  held?: SceneFrame;
  edit?: Edit;
}
const resultsFor = (course: Course, cards: Setup): Request[] =>
  starts(course, cards).map((r) => ({ ...r, want: 'result' }));
const bySeed = (keys: readonly Attempt[], ledger: AttemptLedger) =>
  keys.flatMap((r) => ledger.result(r) ?? []);
const standing = (): Standing => ({
  best: null,
  confirming: false,
  earlier: false,
  lostDeck: false,
  lostBest: false,
  figures: [],
});

function presentation(course: Course, tools: readonly SceneTool[]) {
  return {
    course,
    hand: course.hand.flatMap((id) => tools.find((t) => t.id === id) ?? []),
    styles: course.scene.units.map((u, i) => ({
      id: u.id,
      role: u.labels['lifecycle'],
      label: String(i + 1),
    })),
  };
}

@Injectable()
export class CourseFacade {
  readonly ladder = inject(SceneLadderToken);
  readonly source = inject(SceneTools);
  readonly display = inject(SceneLayers);
  readonly shelf = sceneShelf(inject(SceneDefinitionToken), inject(SceneDemosToken));
  readonly reduced = inject(SceneReducedMotionToken);
  readonly #router = inject(Router);
  readonly #seedSource = inject(SceneSeedSourceToken);
  readonly #store = inject(CourseStore);
  readonly #dispatcher = inject(Dispatcher);
  readonly #ledger = new AttemptLedger(inject(SceneAttemptRunnerToken), () => this.#receive());
  readonly #standings = new Map<string, Standing>();
  readonly #houses = new Map<string, number | null>();
  #course = this.ladder.courses[0];
  #roll: number | null = null;
  #seed = this.#course.seeds[0];
  #tick = 0;
  #playing = false;
  #race = true;
  #restart = false;
  #history: Setup[] = [];
  #cursor = 0;
  #cards: Setup = [];
  #focus?: Focus;
  #preview = false;
  #candidates: Preview[] = [];
  #shown?: Shown;
  #samples: { value: number; keys: Attempt[] }[] = [];
  #dirty = true;
  #unknown = false;
  #rolling = false;
  #empty = false;
  #opened = false;
  #visit = 0;
  readonly vm = signal<ReturnType<CourseFacade['snapshot']> | null>(null);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.#ledger.close());
    effect(() => {
      if (this.source.status() === 'ready') untracked(() => this.#begin());
    });
    inject(SceneClockDriverToken)
      .frames$.pipe(takeUntilDestroyed())
      .subscribe((steps) => {
        if (this.#playing) this.#advance(steps);
        if (this.#dirty && this.#opened) {
          this.vm.set(this.snapshot());
          this.#dirty = false;
        }
      });
  }

  open(id: string | null, roll: string | null) {
    const listed = this.ladder.courses.find((c) => c.id === (id ?? this.#store.last()));
    this.#roll =
      roll !== null && /^-?\d+$/.test(roll) && Number.isSafeInteger(Number(roll))
        ? Number(roll)
        : null;
    this.#unknown = this.#roll === null && (roll !== null || (id !== null && !listed));
    this.#course =
      this.#roll === null
        ? (listed ?? this.ladder.courses[0])
        : rolledCourse(this.#roll, this.ladder.roll);
    this.#opened = false;
    this.#visit++;
    this.#rolling = false;
    this.#empty = false;
    if (this.source.status() === 'ready') this.#begin();
  }

  #begin() {
    if (this.#opened || !this.#visit) return;
    this.#opened = true;
    const c = this.#course;
    this.#seed = c.seeds[0];
    this.#tick = 0;
    this.#focus = undefined;
    this.#samples = [];
    this.#ledger.curve([]);
    this.#shown = undefined;
    this.#candidates = [];
    this.#playing = !this.reduced;
    this.#restart = false;
    this.#preview = false;
    const stored = this.#store.read(c.id, this.#roll !== null);
    const valid = stored && playable(c, this.source.tools(), stored.deck);
    this.#cards = valid ? stored.deck : c.house.cards;
    this.#history = [this.#cards];
    this.#cursor = 0;
    this.#request();
    const current = this.#prepare(c, this.#roll !== null);
    if (stored && !valid) current.lostDeck = true;
    if (this.#roll !== null && !this.#houses.has(c.id)) {
      this.#ledger.keep(resultsFor(c, c.house.cards), (rows) => {
        if (this.#standings.get(courseKey(c)) === current)
          this.#houses.set(c.id, judgmentOf(rows).figure);
        this.#dirty = true;
      });
    }
    this.#commitCurrent();
    for (const course of this.ladder.courses) this.#prepare(course, false);
  }

  #prepare(c: Course, rolled: boolean) {
    const existing = this.#standings.get(courseKey(c));
    if (existing) return existing;
    const record = standing();
    this.#standings.set(courseKey(c), record);
    const saved = this.#store.read(c.id, rolled)?.best;
    if (saved) {
      if (playable(c, this.source.tools(), saved.cards)) {
        record.best = saved;
        record.confirming = true;
        this.#ledger.keep(resultsFor(c, saved.cards), (rows) => {
          const { figure } = judgmentOf(rows);
          record.earlier = figure !== saved.figure;
          record.confirming = false;
          this.#saveBest(c, rolled, record, { cards: saved.cards, figure });
        });
      } else {
        record.lostBest = true;
        this.#dispatcher.dispatch(scenePageEvents.bestChanged({ id: c.id, rolled, best: null }));
      }
    }
    return record;
  }

  #saveBest(c: Course, rolled: boolean, record: Standing, best: Best) {
    if (this.#standings.get(courseKey(c)) !== record) return;
    record.best = best;
    this.#dispatcher.dispatch(scenePageEvents.bestChanged({ id: c.id, rolled, best }));
    if (courseKey(c) === courseKey(this.#course)) this.#requestGhost();
    this.#dirty = true;
  }

  #commitCurrent() {
    const c = this.#course;
    const rolled = this.#roll !== null;
    const record = this.#prepare(c, rolled);
    const cards = this.#cards;
    const oldest = rolled ? this.#store.rolls().at(-1)?.id : undefined;
    this.#dispatcher.dispatch(scenePageEvents.deckCommitted({ id: c.id, rolled, deck: cards }));
    if (oldest && !this.#store.read(oldest, true)) {
      this.#standings.delete(courseKey({ ...c, id: oldest }));
      this.#houses.delete(oldest);
    }
    this.#ledger.keep(resultsFor(c, cards), (rows) => {
      const { figure } = judgmentOf(rows);
      if (figure !== null) {
        record.figures.push(figure);
        if (record.best?.figure == null || figure < record.best.figure)
          this.#saveBest(c, rolled, record, { cards, figure });
      }
      this.#dirty = true;
    });
    this.#requestGhost();
  }

  #ghost() {
    const c = this.#course;
    const best = this.#standings.get(courseKey(c))?.best;
    return attempt(c, best?.cards ?? c.house.cards, this.#seed);
  }

  #requestGhost() {
    const ghost = this.#ghost();
    const current = this.#shown?.attempt ?? attempt(this.#course, this.#cards, this.#seed);
    this.#ledger.protect(current, this.#shown?.drawing.tick ?? this.#tick, ghost);
    this.#ledger.keep([{ ...ghost, want: 'recording' }]);
  }

  #request(edit?: Edit) {
    const c = this.#course;
    const shown = attempt(c, this.#cards, this.#seed);
    // A replacement recording can arrive before its paths. Hold one frame
    // with the previous paths even if the replacement takes its replay slot.
    if (this.#shown) this.#shown.held = this.#frame(this.#shown);
    const previous = this.#shown?.attempt.key === shown.key ? this.#shown : undefined;
    const held = previous?.held ?? this.#frame({ attempt: shown });
    const tick = previous?.held
      ? previous.drawing.tick
      : this.#ledger.drawingTick(shown, this.#tick);
    // Only drawings already in flight can still answer for an earlier input.
    this.#candidates = this.#candidates.filter(
      (p) => this.#ledger.drawingStarted(p.attempt, p.tick) && p.attempt.key !== shown.key,
    );
    this.#candidates.push({ attempt: shown, edit, tick, held });
    const requests: Request[] = [
      { ...shown, want: 'drawing', tick },
      ...resultsFor(c, this.#cards),
    ];
    if (!this.#preview) requests.push({ ...shown, want: 'recording' });
    this.#ledger.show(courseKey(c), requests);
    this.#receive();
  }

  #receive() {
    this.#dirty = true;
    // Prefer the latest deck with a complete drawing. Once it wins, a previous
    // deck answering late cannot take its place.
    for (let i = this.#candidates.length - 1; i >= 0; i--) {
      const candidate = this.#candidates[i];
      const a = candidate.attempt;
      const drawing = this.#ledger.drawing(a, candidate.tick);
      if (!drawing || !this.#ledger.result(a)) continue;
      // A late drawing can win at a different tick while another replay is in flight.
      const held = this.#frame({ ...candidate, drawing });
      if (!held) continue;
      this.#shown = { attempt: a, drawing, held };
      this.#candidates.splice(0, i + 1);
      this.#ledger.protect(a, drawing.tick, this.#ghost());
      break;
    }
  }

  #advance(steps: number) {
    const a = this.#shown?.attempt;
    if (!a || a.cards !== this.#cards) return;
    const frames = this.#ledger.recording(a);
    if (!frames?.length) return;
    const end = this.#ledger.result(a)?.tick ?? 0;
    const next = Math.min(end, this.#tick + steps, frames.length - 1);
    if (next > this.#tick) {
      this.#tick = next;
      this.#dirty = true;
    }
    if (this.#tick >= end) {
      this.#playing = false;
      this.#dirty = true;
    }
  }

  scrub(tick: number) {
    this.#playing = false;
    this.#restart = false;
    this.#tick = tick;
    this.#dirty = true;
    const current = attempt(this.#course, this.#cards, this.#seed);
    if (this.#shown?.attempt.key === current.key && this.#frame(this.#shown)) return;
    // A pending drawing already carries the whole path. Use the recording
    // for the new tick when it arrives instead of queueing another drawing.
    const candidate = this.#candidates.find((p) => p.attempt.key === current.key);
    if (candidate) {
      candidate.held = this.#frame(candidate);
      if (candidate.held) return;
    }
    this.#request();
  }

  play() {
    if (this.#playing) {
      this.#playing = false;
    } else {
      if (this.#shown && this.#tick >= (this.#ledger.result(this.#shown.attempt)?.tick ?? Infinity))
        this.scrub(0);
      this.#playing = true;
    }
    this.#dirty = true;
  }

  race() {
    this.#race = !this.#race;
    this.#dirty = true;
  }

  chooseSeed(seed: number) {
    if (seed === this.#seed) return;
    this.#seed = seed;
    this.#shown = undefined;
    this.#candidates = [];
    this.#request();
    this.#requestGhost();
  }

  #frame({ attempt: a, drawing, held }: AttemptFrame) {
    const end = this.#ledger.result(a)?.tick ?? Infinity;
    const tick = Math.min(this.#tick, end);
    return (
      this.#ledger.recording(a)?.[tick] ??
      (held?.frameNo === tick ? held : undefined) ??
      (drawing?.frame.frameNo === tick ? drawing.frame : undefined)
    );
  }

  #pauseEdit() {
    if (!this.#preview) {
      const end = this.#shown && this.#ledger.result(this.#shown.attempt)?.tick;
      this.#restart = !this.reduced && end !== undefined && this.#tick === end;
    }
    this.#playing = false;
  }

  input(edit: Edit) {
    this.#pauseEdit();
    this.#preview = true;
    this.#cards = changed(this.#cards, edit);
    this.#request(edit);
    if (this.#focus && (edit.index !== this.#focus.index || edit.name !== this.#focus.name))
      this.#sample();
  }

  cancel() {
    if (!this.#preview) return;
    this.#preview = false;
    this.#restart = false;
    this.#cards = this.#history[this.#cursor];
    this.#request();
    this.#sample();
  }

  change(edit: Edit) {
    this.#commit(changed(this.#cards, edit), edit);
  }

  #commit(cards: Setup, edit?: Edit, append = true) {
    if (!edit) this.#focus = undefined;
    this.#pauseEdit();
    this.#preview = false;
    this.#cards = cards;
    if (append) {
      this.#history.splice(this.#cursor + 1, Infinity, cards);
      this.#cursor++;
    }
    if (this.#restart) {
      this.#tick = 0;
      this.#playing = true;
    }
    this.#restart = false;
    this.#request(edit);
    this.#commitCurrent();
    if (!edit || edit.index !== this.#focus?.index || edit.name !== this.#focus.name)
      this.#sample();
  }

  undo() {
    if (this.#cursor > 0) this.#commit(this.#history[--this.#cursor], undefined, false);
  }
  redo() {
    if (this.#cursor + 1 < this.#history.length)
      this.#commit(this.#history[++this.#cursor], undefined, false);
  }
  reset() {
    this.#commit(this.#course.house.cards);
  }
  restore() {
    const best = this.#standings.get(courseKey(this.#course))?.best;
    if (best) this.#commit(best.cards);
  }
  add(tool: SceneTool) {
    this.#commit([...this.#cards, cardOf(tool)]);
  }
  remove(index: number) {
    this.#focus = undefined;
    this.#commit(this.#cards.filter((_, i) => i !== index));
  }
  move(index: number, direction: number) {
    const cards = [...this.#cards];
    cards.splice(index + direction, 0, ...cards.splice(index, 1));
    this.#focus = undefined;
    this.#commit(cards);
  }

  #rendered?: { course: Course; cards: Setup; deck: ReturnType<typeof deckOf> };
  #deck() {
    if (this.#rendered?.cards !== this.#cards || this.#rendered.course !== this.#course)
      this.#rendered = {
        course: this.#course,
        cards: this.#cards,
        deck: deckOf(this.#course, this.source.tools(), this.#cards),
      };
    return this.#rendered.deck;
  }
  #knob() {
    return (
      this.#focus &&
      this.#deck()[this.#focus.index]?.knobs.find((k) => k.name === this.#focus?.name)
    );
  }

  focus(focus: Focus) {
    this.#focus = focus;
    this.#sample();
  }

  #sample() {
    const knob = this.#knob();
    this.#samples = knob
      ? samplesOf(knob).map((value) => ({
          value,
          keys: starts(this.#course, changed(this.#cards, { ...knob, value })),
        }))
      : [];
    const last = this.#samples.length - 1;
    const order = new Set([0, last, Math.round(last / 2), ...this.#samples.keys()]);
    this.#ledger.curve([...order].flatMap((i) => this.#samples[i]?.keys ?? []));
    this.#dirty = true;
  }

  #curve(knob: Knob) {
    return curveOf(
      knob,
      this.#samples.map(({ value, keys }) => {
        const result = judgmentOf(bySeed(keys, this.#ledger));
        return { value, figure: result.covered === keys.length ? result.figure : undefined };
      }),
    );
  }

  roll() {
    if (this.#rolling) return;
    this.#rolling = true;
    this.#empty = false;
    this.#dirty = true;
    this.#tryRoll(8, this.#visit);
  }

  #tryRoll(remaining: number, visit: number) {
    if (!remaining) {
      this.#rolling = false;
      this.#empty = true;
      this.#dirty = true;
      return;
    }
    const seed = this.#seedSource();
    const c = rolledCourse(seed, this.ladder.roll);
    const requests = resultsFor(c, c.house.cards);
    const answers: AttemptResult[] = [];
    const confirm = (index: number) => {
      this.#ledger.keep([requests[index]], ([result]) => {
        if (this.#visit !== visit) return;
        if (result.figure === null) {
          this.#tryRoll(remaining - 1, visit);
          return;
        }
        answers.push(result);
        if (index + 1 < requests.length) {
          confirm(index + 1);
          return;
        }
        const { figure } = judgmentOf(answers);
        this.#houses.set(c.id, figure);
        this.#rolling = false;
        this.#dirty = true;
        void this.#router.navigate(['/', BasePaths.Scene], { queryParams: { roll: seed } });
      });
    };
    confirm(0);
  }

  #entry(c: Course, roll: number | null = null) {
    const record = this.#standings.get(courseKey(c)) ?? standing();
    const best = record.confirming ? null : (record.best?.figure ?? null);
    const house = roll === null ? c.house.figure : this.#houses.get(c.id);
    return {
      id: c.id,
      name: 'scene.courses.names.' + (roll === null ? c.id : 'roll'),
      house,
      ...record,
      confirmed: best,
      marks: marksOf(c, best, house),
    };
  }

  #reference() {
    const ghost = this.#ghost();
    const end = this.#ledger.result(ghost)?.tick;
    const shadow = this.#ledger.recording(ghost)?.[Math.min(this.#tick, end ?? Infinity)];
    return { end, shadow: this.#race ? shadow : undefined };
  }

  // A new start can deliver its ghost before the current deck's drawing.
  #ghostOnly() {
    const { shadow } = this.#reference();
    if (!shadow) return null;
    const blank = {
      ...shadow,
      units: [],
      anchors: [],
      slots: [],
      collisions: [],
      routes: [],
      rays: [],
      events: [],
      bullets: [],
      impacts: [],
    };
    return { frames: of(blank), paths: { lines: [], contacts: [], downs: [] }, ghost: [shadow] };
  }

  #field() {
    const shown = this.#shown;
    if (!shown) return null;
    const a = shown.attempt;
    const frame = this.#frame(shown);
    if (!frame) return null;
    const rows = bySeed(starts(a.course, a.cards), this.#ledger);
    const judgment = judgmentOf(rows);
    const result = this.#ledger.result(a);
    const { end, shadow } = this.#reference();
    const behind = a.key !== attempt(this.#course, this.#cards, this.#seed).key;
    const pending = this.#candidates.at(-1)?.edit;
    const card = pending && a.cards[pending.index];
    const edit =
      pending && card && card.toolId === this.#cards[pending.index]?.toolId
        ? { ...pending, value: pending.name === 'start' ? card.at / 60 : card.params[pending.name] }
        : undefined;
    return {
      frame,
      frames: of(frame),
      paths: shown.drawing.paths,
      ghost: shadow ? [shadow] : [],
      behind,
      edit: behind ? edit : undefined,
      judgment,
      result,
      failed: rows.filter((r) => r.figure === null),
      chips: a.course.seeds.map((seed) => ({
        seed,
        figure: rows.find((r) => r.seed === seed)?.figure,
      })),
      length: Math.max(result?.tick ?? 0, end ?? 0, this.#tick),
    };
  }

  #fixed?: ReturnType<typeof presentation>;

  snapshot() {
    const c = this.#course;
    const entry = this.#entry(c, this.#roll);
    const field = this.#field();
    if (this.#fixed?.course !== c) this.#fixed = presentation(c, this.source.tools());
    const knob = this.#knob();
    return {
      entry,
      course: c,
      roll: this.#roll,
      seed: this.#seed,
      playing: this.#playing,
      tick: this.#tick,
      race: this.#race,
      rolling: this.#rolling,
      empty: this.#empty,
      unknown: this.#unknown,
      pending: this.#ledger.pending,
      storageFailed: this.#store.unwritable() || this.#store.unreadable(),
      unreadable: this.#store.unreadable(),
      entries: this.ladder.courses.map((course) => this.#entry(course)),
      spark: sparkline(entry.figures.slice(-40)),
      deck: this.#deck(),
      hand: this.#fixed.hand,
      undo: this.#cursor > 0,
      redo: this.#cursor + 1 < this.#history.length,
      field,
      canvas: field ?? this.#ghostOnly(),
      waitingChips: c.seeds.map((seed) => ({
        seed,
        figure: this.#ledger.result(attempt(c, this.#cards, seed))?.figure,
      })),
      curve: knob ? this.#curve(knob) : null,
      styles: this.#fixed.styles,
    };
  }
}

export type CourseView = ReturnType<CourseFacade['snapshot']>;
