import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';

import { createCatalogLoader } from '@dotln-angular/catalog';
import type { Tool } from '@dotln-angular/models';
import { CourseStore } from '@dotln-angular/scene-data-access';
import type { Setup } from '@dotln-angular/scene-engine';

import { provideCourseFacadeTestKit } from '../../../testing/src';
import { HeldRunner } from '../../../testing/src/lib/held-runner';
import file from '../../testing/fixtures/scene-courses.json';
import { ladderOf } from '../courses/ladder';
import { changed } from '../mappers/course-mapper';
import type { Request } from '../models/attempt-runner';
import { SceneAttemptRunnerToken, SceneSeedSourceToken } from '../models/scene-tokens';
import { memoBounds } from './attempt-ledger';
import { CourseFacade } from './course.facade';

const course = ladderOf(file).courses[0];
const house = course.house.cards;
const storage = 'dotln-angular.scene.courses';
const edit = (value: number) => ({ index: 2, name: 'start', value });
const valueOf = (r: Request) => r.cards[2].at / 60;
const saved = (deck: Setup, cards: Setup = house, figure = 5) =>
  JSON.stringify({
    version: 1,
    rolls: [],
    last: course.id,
    ladder: [{ id: course.id, deck, best: { cards, figure } }],
  });
let tools: readonly Tool[];
beforeAll(async () => {
  tools = await createCatalogLoader().load('aifg');
});

async function visit({
  capacity = 1,
  reduced = true,
  stored = '',
  failed = false,
  wait = false,
} = {}) {
  const kit = provideCourseFacadeTestKit({ tools, reducedMotion: reduced });
  const runner = new HeldRunner(capacity);
  let seed = 0;
  if (stored) kit.store.values.set(storage, stored);
  const { load } = kit.catalog.loader;
  if (failed) kit.catalog.loader.load = () => Promise.reject(new Error('offline'));
  TestBed.configureTestingModule({
    providers: [
      ...kit.providers,
      { provide: SceneAttemptRunnerToken, useValue: runner },
      { provide: SceneSeedSourceToken, useValue: () => ++seed },
    ],
  });
  const page = TestBed.inject(CourseFacade);
  const store = TestBed.inject(CourseStore);
  page.open(null, null);
  await vi.waitFor(() => expect(page.source.status()).toBe(failed ? 'failed' : 'ready'));
  TestBed.tick();
  if (!wait) runner.drain();
  kit.clock.tick(0);
  const retry = async () => {
    kit.catalog.loader.load = load;
    await page.source.load();
    TestBed.tick();
  };
  return {
    page,
    kit,
    runner,
    view: () => page.snapshot(),
    record: () => store.read(course.id),
    retry,
  };
}

describe('course judgments', () => {
  it('stops dispatch and cannot overwrite a newer visit after the page closes', async () => {
    const { runner, kit, page } = await visit();
    page.change(edit(1));
    page.change(edit(2));
    const stored = kit.store.values.get(storage);
    const count = runner.history.length;
    TestBed.resetTestingModule();
    runner.drain(() => 1);
    expect(runner.history).toHaveLength(count);
    expect(kit.store.values.get(storage)).toBe(stored);
  });

  it('names the value of the newly dragged knob in the setup still shown', async () => {
    const { page, runner, view } = await visit();
    page.change(edit(2));
    runner.drain();
    page.input({ index: 2, name: 'separation-weight', value: 3 });
    expect(view().field?.edit).toMatchObject({
      name: 'separation-weight',
      value: house[2].params['separation-weight'],
    });
  });

  it('asks for a judgment on input before any change', async () => {
    const { page, runner, view, record } = await visit();
    page.scrub(112);
    page.input(edit(2));
    expect(view().deck[2].knobs.at(-1)?.value).toBe(2);
    expect(runner.queue[0].request).toMatchObject({
      want: 'drawing',
      tick: 112,
      seed: 1,
      cards: changed(house, edit(2)),
    });
    expect(record()?.deck).toEqual(house);
    runner.finish(undefined, 8);
    expect(view().field).toMatchObject({
      frame: { frameNo: 112 },
      judgment: { covered: 1, figure: 8, parts: [{ amount: 8 }] },
      paths: { contacts: [{ x: 1, y: 8 }] },
    });
    runner.finish(undefined, 9);
    expect(view().field?.judgment).toMatchObject({ covered: 2, figure: 8.5 });
    runner.finish(undefined, null);
    expect(view().field?.judgment).toMatchObject({ covered: 3, figure: null, failed: [3] });
    expect(view().field?.failed[0].counts.blocked).toBe(20);
    runner.finish(undefined, 10);
    runner.finish(undefined, 9);
    expect(view().field?.chips.map((c) => c.figure)).toEqual([8, 9, null, 10, 9]);
    expect(view().field?.judgment.figure).toBeNull();
  });

  it.each([false, true])('pairs A and B in either order, A after B %s', async (late) => {
    const { page, runner, view } = await visit({ capacity: 10 });
    page.input(edit(1));
    page.input(edit(2));
    const finish = (n: number) => {
      for (const job of [...runner.queue]) if (valueOf(job.request) === n) runner.finish(job, n);
    };
    const check = (n: number) => {
      const field = view().field;
      expect(field?.paths.contacts).toEqual([{ x: 1, y: n }]);
      expect(field?.judgment).toMatchObject({ figure: n, covered: 5, parts: [{ amount: n }] });
      expect(field?.chips.map((c) => c.figure)).toEqual([n, n, n, n, n]);
      expect(field?.edit?.value).toBe(n === 1 ? 1 : undefined);
      expect(field?.frame.frameNo).toBe(0);
    };
    finish(late ? 2 : 1);
    check(late ? 2 : 1);
    finish(late ? 1 : 2);
    check(2);
  });

  it('coalesces nine inputs behind a busy attempt and publishes three replies once per frame', async () => {
    const { page, kit, runner, view } = await visit();
    const write = vi.spyOn(page.vm, 'set');
    for (let i = 1; i <= 10; i++) page.input(edit(i));
    runner.finish(undefined, 6);
    expect(view().field?.edit?.value).toBe(1);
    expect(valueOf(runner.queue[0].request)).toBe(10);
    runner.finish();
    runner.finish();
    expect(write).not.toHaveBeenCalled();
    kit.clock.tick();
    kit.clock.tick();
    expect(write).toHaveBeenCalledTimes(1);
    runner.drain();
    expect(new Set(runner.history.map(valueOf))).toEqual(new Set([0, 1, 10]));
  });

  it.each([1, 2])('keeps the pair together on a backtrack with %i drawings', async (drawings) => {
    const { page, runner, view } = await withBound(drawings);
    page.scrub(15);
    page.input(edit(1));
    runner.drain(() => 1);
    page.input(edit(2));
    runner.drain(() => 2);
    page.input(edit(1));
    if (drawings === 1) {
      expect(view().field?.judgment.figure).toBe(2);
      expect(runner.queue[0].request).toMatchObject({ want: 'drawing', seed: 1, tick: 15 });
      runner.finish(undefined, 1);
    }
    expect(view().field).toMatchObject({
      judgment: { figure: 1 },
      paths: { contacts: [{ y: 1 }] },
      frame: { frameNo: 15 },
    });
    expect(runner.queue).toEqual([]);
  });

  it('pairs a cached drawing with a missing selected result after eviction', async () => {
    const previous = memoBounds.results;
    const bounded = async () => {
      try {
        memoBounds.results = 10;
        return await visit({ capacity: 10 });
      } finally {
        memoBounds.results = previous;
      }
    };
    const { page, runner, view } = await bounded();
    page.scrub(33);
    for (const n of [1, 2, 3, 4]) {
      page.input(edit(n));
      runner.drain(() => n);
    }
    page.input(edit(1));
    expect(runner.queue.every(({ request }) => request.want === 'result')).toBe(true);
    const selected = runner.queue.find((j) => j.request.seed === 1);
    expect(selected).toBeDefined();
    expect(view().field?.judgment.figure).toBe(4);
    runner.finish(selected, 1);
    expect(view().field).toMatchObject({
      frame: { frameNo: 33 },
      paths: { contacts: [{ y: 1 }] },
      judgment: { figure: 1, covered: 1 },
    });
    runner.drain(() => 1);
    expect(view().field?.judgment.covered).toBe(5);
  });

  it('samples the ends and middle first, keeps the curve while dragging and still asks for a drawing', async () => {
    const { page, runner, view } = await visit();
    page.scrub(50);
    runner.history.length = 0;
    page.focus(edit(1));
    runner.drain((r) => valueOf(r) + 1);
    const points = view().curve?.points ?? [];
    expect(points).toHaveLength(17);
    expect([...new Set(runner.history.map(valueOf))].slice(0, 2)).toEqual([
      points[16].value,
      points[8].value,
    ]);
    expect(points.every((p) => Number.isInteger(2 * p.value))).toBe(true);
    runner.history.length = 0;
    page.input(edit(points[3].value));
    expect(view().field?.judgment.figure).toBe(10);
    expect(runner.history).toHaveLength(1);
    expect(runner.history[0]).toMatchObject({ want: 'drawing', tick: 50 });
    runner.drain((r) => valueOf(r) + 1);
    expect(view().curve?.points).toEqual(points);
    expect(view().field?.judgment.figure).toBe(points[3].figure);
    expect(view().curve?.dot).toBe(points[3].x);
  });

  it('keeps only samples for the focused knob and the other cards as they now stand', async () => {
    const { page, runner, view } = await visit();
    page.focus(edit(0));
    const radius = { index: 1, name: 'slow-radius' };
    page.focus(radius);
    runner.finish(undefined, 88);
    expect(view().curve?.ready).toBe(0);
    runner.drain(() => 3);
    expect(view().curve?.points.every((p) => p.figure === 3)).toBe(true);
    page.input(edit(3));
    expect(view().curve?.ready).toBe(0);
    runner.drain(() => 4);
    expect(view().curve?.points.every((p) => p.figure === 4)).toBe(true);
    page.add(view().hand[0]);
    expect(view().curve).toBeNull();
  });
});

async function withBound(drawings: number) {
  const previous = memoBounds.drawings;
  try {
    memoBounds.drawings = drawings;
    return await visit({ capacity: 12 });
  } finally {
    memoBounds.drawings = previous;
  }
}

describe('course playhead', () => {
  it.each([
    [200, 100, 150],
    [150, 200, 100],
  ])('draws only tick 150 when %i, %i, %i arrive', async (a, b, c) => {
    const { page, runner, view } = await withBound(1);
    page.input(edit(1));
    runner.drain();
    for (const n of [100, 200, 150]) page.scrub(n);
    let shown = false;
    for (const tick of [a, b, c]) {
      const job = runner.queue.find(({ request: r }) => r.want === 'drawing' && r.tick === tick);
      expect(job).toBeDefined();
      runner.finish(job);
      shown ||= tick === 150;
      expect(view().field?.frame.frameNo).toBe(shown ? 150 : undefined);
    }
    expect(runner.history.filter((r) => r.want === 'drawing' && r.tick === 150)).toHaveLength(1);
  });

  it('scrubs the recording without requests, holds past a shorter end and stops on the last tick', async () => {
    const { page, kit, runner, view } = await visit();
    kit.clock.tick(60);
    expect(view().tick).toBe(0);
    page.play();
    kit.clock.tick(60);
    expect(view().tick).toBe(60);
    kit.clock.tick(300);
    expect(view()).toMatchObject({ tick: 300, playing: false });
    page.scrub(177);
    const frame = view().field?.frame;
    page.scrub(30);
    page.scrub(177);
    expect(view().field?.frame).toBe(frame);
    expect(runner.queue).toEqual([]);
    page.input(edit(1));
    runner.finish(undefined, 8, 95);
    expect(view()).toMatchObject({
      tick: 177,
      field: { frame: { frameNo: 95 }, result: { tick: 95 }, length: 300 },
    });
    page.change(edit(1));
    expect(view().playing).toBe(false);
  });

  it('keeps the displayed pair when a committed replay displaces its recording before its paths arrive', async () => {
    const { page, runner, view } = await visit({ capacity: 20 });
    page.change(edit(1));
    runner.drain(() => 15);
    page.scrub(150);
    const before = view().field;
    expect(before?.frame.frameNo).toBe(150);
    page.change(edit(2));
    const job = runner.queue.find((j) => j.request.want === 'recording');
    if (!job) throw new Error('New recording missing');
    runner.part(job, 0, 120);
    expect(view().field?.frame).toBe(before?.frame);
    runner.finish(job, 13);
    expect(view().field?.judgment.figure).toBe(15);
    expect(view().field?.paths).toBe(before?.paths);
    runner.drain(() => 13);
    expect(view().field).toMatchObject({ frame: { frameNo: 150 }, judgment: { figure: 13 } });
  });

  it('holds a late preview at the scrubbed tick when the next replay takes its slot', async () => {
    const { page, runner, view } = await visit({ capacity: 20 });
    page.change(edit(1));
    const movie = runner.queue.find((j) => j.request.want === 'recording');
    const paths = runner.queue.find((j) => j.request.want === 'drawing');
    if (!movie || !paths) throw new Error('Missing replay or drawing');
    runner.finish(movie, 15);
    page.scrub(150);
    page.change(edit(2));
    runner.finish(paths, 15);
    const shown = view().field;
    expect(shown?.frame.frameNo).toBe(150);
    expect(shown?.paths.contacts[0]?.y).toBe(15);
    const next = runner.queue.find((j) => j.request.want === 'recording');
    if (!next) throw new Error('Missing next replay');
    runner.finish(next, 13);
    expect(view().field?.frame).toBe(shown?.frame);
    expect(view().field?.paths).toBe(shown?.paths);
    runner.drain((r) => (valueOf(r) === 1 ? 15 : 13));
    expect(view().field).toMatchObject({ frame: { frameNo: 150 }, judgment: { figure: 13 } });
  });

  it('a scrub and the active start use cached paths and frames at different ticks', async () => {
    const { page, runner, view } = await visit();
    page.scrub(150);
    page.chooseSeed(1);
    expect(runner.queue).toEqual([]);
    page.chooseSeed(2);
    runner.drain();
    page.scrub(95);
    page.chooseSeed(1);
    expect(runner.queue).toEqual([]);
    expect(view().field).toMatchObject({ frame: { frameNo: 95 }, paths: { contacts: [{ x: 1 }] } });
  });

  it('scrubs a newly chosen start while its drawing is late without starting another job', async () => {
    const { page, runner, view } = await visit({ capacity: 12 });
    page.chooseSeed(3);
    expect(view().field).toBeNull();
    expect(view().waitingChips.map((c) => c.seed)).toEqual(course.seeds);
    const recording = runner.queue.find((j) => j.request.want === 'recording');
    const drawing = runner.queue.find((j) => j.request.want === 'drawing');
    expect(recording).toBeDefined();
    expect(drawing).toBeDefined();
    runner.finish(recording);
    const before = runner.history.length;
    page.scrub(42);
    page.scrub(110);
    expect(runner.history).toHaveLength(before);
    runner.finish(drawing);
    expect(view().field).toMatchObject({
      frame: { frameNo: 110 },
      paths: { contacts: [{ x: 3 }] },
    });
  });

  it('waits for each recording part before playing its frames', async () => {
    const { page, kit, runner, view } = await visit({ capacity: 8, wait: true });
    runner.finish();
    const job = runner.queue.find((j) => j.request.want === 'recording');
    if (!job) throw new Error('No recording requested');
    page.play();
    kit.clock.tick(130);
    expect(view().tick).toBe(0);
    runner.part(job, 0, 120);
    kit.clock.tick(120);
    expect(view().tick).toBe(119);
    runner.part(job, 120, 120);
    kit.clock.tick(30);
    expect(view().tick).toBe(149);
  });

  it('stops on input while playing, holds through change and restarts only after the end', async () => {
    const { page, kit, runner, view } = await visit({ reduced: false });
    kit.clock.tick(70);
    expect(view()).toMatchObject({ playing: true, tick: 70 });
    page.input(edit(3));
    runner.drain();
    kit.clock.tick(80);
    expect(view()).toMatchObject({ playing: false, tick: 70, field: { frame: { frameNo: 70 } } });
    page.change(edit(3));
    runner.drain();
    kit.clock.tick(80);
    expect(view().tick).toBe(70);
    page.play();
    kit.clock.tick(400);
    page.input(edit(1));
    page.change(edit(1));
    runner.drain();
    kit.clock.tick(15);
    expect(view()).toMatchObject({ playing: true, tick: 15 });
  });

  it.each([true, false])(
    'chooses the best as ghost on the new seed, recording first %s',
    async (first) => {
      const { page, runner, view } = await visit({ capacity: 20 });
      page.scrub(111);
      page.change(edit(2));
      page.chooseSeed(3);
      const ghost = runner.queue.find(
        (j) => j.request.want === 'recording' && j.request.seed === 3 && valueOf(j.request) === 0,
      );
      const drawing = runner.queue.find(
        (j) => j.request.want === 'drawing' && j.request.seed === 3,
      );
      expect(ghost?.request.cards).toEqual(house);
      expect(drawing).toBeDefined();
      if (first) {
        runner.finish(ghost, 10, 80);
        expect(view().field).toBeNull();
        expect(view().canvas?.ghost[0]?.frameNo).toBe(80);
      }
      runner.finish(drawing, 20);
      if (!first) runner.finish(ghost, 10, 80);
      runner.drain(() => 20);
      expect(view()).toMatchObject({
        tick: 111,
        seed: 3,
        field: { paths: { contacts: [{ x: 3 }] }, ghost: [{ frameNo: 80 }] },
      });
      page.input(edit(4));
      runner.drain(() => 30);
      expect(view().field?.ghost[0].frameNo).toBe(80);
      page.race();
      expect(view().field?.ghost).toEqual([]);
    },
  );
});

describe('course history', () => {
  it('cancels a preview without awarding its lower figure or writing history', async () => {
    const { page, runner, view, record } = await visit();
    const before = record();
    const deck = view().deck;
    const figures = [...view().entry.figures];
    page.input(edit(4));
    runner.drain(() => 3);
    expect(view().field?.judgment.figure).toBe(3);
    page.cancel();
    runner.drain();
    expect(view().deck).toEqual(deck);
    expect(view().undo).toBe(false);
    expect(view().entry.figures).toEqual(figures);
    expect(record()).toEqual(before);
    expect(view().field?.judgment.figure).toBe(10);
  });

  it('takes a whole drag as one history entry and restores a ten-entry edit in both directions', async () => {
    const { page, view, runner } = await visit();
    for (let n = 1; n <= 10; n++) {
      page.input(edit(n - 0.5));
      page.input(edit(n));
      page.change(edit(n));
    }
    const start = () => view().deck[2].knobs.at(-1)?.value;
    for (let n = 9; n >= 0; n--) {
      page.undo();
      expect(start()).toBe(n);
    }
    expect(view().undo).toBe(false);
    for (let n = 1; n <= 10; n++) {
      page.redo();
      expect(start()).toBe(n);
    }
    for (let n = 0; n < 10; n++) page.change(edit(n));
    runner.drain();
    expect(runner.history.every((r) => r.cards.length === 4)).toBe(true);
  });

  it('adds another copy with defaults, reorders and removes whole cards, resets and restores', async () => {
    const { page, view, runner } = await visit();
    expect(view().hand.map((t) => t.id)).toEqual(course.hand);
    page.add(view().hand[1]);
    expect(view().deck[4].knobs.map((k) => k.value)).toEqual([1, 10, 1, 0.25, 0]);
    page.move(4, -1);
    expect(view().deck[3].id).toBe(house[1].toolId);
    page.move(3, 1);
    page.remove(4);
    expect(view().deck).toHaveLength(4);
    page.undo();
    expect(view().deck).toHaveLength(5);
    page.redo();
    runner.drain();
    page.change(edit(2));
    runner.drain(() => 6);
    page.reset();
    runner.drain();
    expect(view().deck[2].knobs.at(-1)?.value).toBe(0);
    page.restore();
    runner.drain();
    expect(view().entry.confirmed).toBe(6);
    expect(view().deck[2].knobs.at(-1)?.value).toBe(2);
    page.undo();
    expect(view().deck[2].knobs.at(-1)?.value).toBe(0);
  });
});

describe('course bests', () => {
  it('keeps committed A, B and C in order even with C on the deck', async () => {
    const { page, runner, view, record } = await visit();
    for (const n of [1, 2, 3]) page.change(edit(n));
    runner.drain((r) => [10, 9, 6, 8][valueOf(r)]);
    expect(view().entry.figures).toEqual([10, 9, 6, 8]);
    expect(view().pending).toBe(0);
    for (const n of [1, 2, 3])
      expect(new Set(runner.history.filter((r) => valueOf(r) === n).map((r) => r.seed))).toEqual(
        new Set(course.seeds),
      );
    expect(record()).toEqual({
      id: course.id,
      deck: changed(house, edit(3)),
      best: { cards: changed(house, edit(2)), figure: 6 },
    });
  });

  it('stores the last deck before any reply and judges only that and the saved best on return', async () => {
    const { page, runner, kit, record } = await visit();
    page.change(edit(1));
    page.change(edit(2));
    TestBed.tick();
    expect(runner.queue.length).toBe(1);
    expect(record()?.best?.figure).toBe(10);
    expect(record()?.deck).toEqual(changed(house, edit(2)));
    const stored = kit.store.values.get(storage);
    TestBed.resetTestingModule();
    const next = await visit({ stored, wait: true });
    next.runner.drain((r) => (valueOf(r) === 2 ? 7 : 8));
    expect(new Set(next.runner.history.map(valueOf))).toEqual(new Set([0, 2]));
    expect(next.record()?.best).toEqual({ cards: changed(house, edit(2)), figure: 7 });
  });

  it.each([null, 12, 7])(
    'never promotes a preview even when release earns %s',
    async (released) => {
      const { page, runner, record } = await visit();
      page.input(edit(2));
      runner.drain(() => 2);
      expect(record()?.best?.figure).toBe(10);
      page.change(edit(3));
      runner.drain(() => released);
      expect(record()?.best?.figure).toBe(released === 7 ? 7 : 10);
    },
  );

  it.each([8, null])(
    'confirms a stored best before counting marks or comparing a commit, new figure %s',
    async (figure) => {
      const { page, runner, view, record } = await visit({ stored: saved(house), wait: true });
      expect(view().entry).toMatchObject({
        confirming: true,
        confirmed: null,
        best: { figure: 5 },
      });
      expect(view().entry.marks.some((m) => m.earned)).toBe(false);
      page.change(edit(2));
      runner.drain((r) => (valueOf(r) === 2 ? 9 : figure));
      expect(view().entry).toMatchObject({
        confirming: false,
        earlier: true,
        confirmed: figure ?? 9,
      });
      expect(record()?.best?.figure).toBe(figure ?? 9);
      expect(view().entry.marks.map((m) => m.earned)).toEqual([true, figure === 8, false]);
    },
  );

  it.each([
    { toolId: 'aifg-a:177' },
    { kind: 'path.follow' },
    { at: course.limit + 30 },
    { at: 1 },
    { params: {} },
    { params: { heuristic: 3, extra: 1 } },
    { params: { heuristic: 99 } },
    { params: { heuristic: 0.1 } },
  ])('forgets an invalid stored deck and best only once tools load %o', async (mutation) => {
    const invalid = [{ ...house[0], ...mutation }, ...house.slice(1)] as Setup;
    const stored = saved(invalid, invalid);
    const { retry, view, record } = await visit({ stored, failed: true });
    expect(record()?.best?.figure).toBe(5);
    await retry();
    expect(view().entry).toMatchObject({ lostDeck: true, lostBest: true });
    expect(record()).toMatchObject({ deck: house, best: null });
  });
});

describe('course rolls', () => {
  it('collects every confirmed start of a roll even under result eviction', async () => {
    const old = memoBounds.results;
    const bounded = async () => {
      try {
        memoBounds.results = 6;
        return await visit();
      } finally {
        memoBounds.results = old;
      }
    };
    const { page, runner, view } = await bounded();
    const go = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    page.roll();
    runner.drain((r) => r.seed * 10);
    expect(go).toHaveBeenCalledTimes(1);
    page.open(null, '1');
    expect(view().entry.house).toBe(30);
  });

  it('waits for five successful starts of the third roll', async () => {
    const { page, runner, view } = await visit();
    const go = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    page.roll();
    runner.finish(undefined, 10);
    expect(go).not.toHaveBeenCalled();
    runner.finish(undefined, null);
    expect(runner.queue[0].request.course.id).toBe('roll-2');
    runner.finish(undefined, null);
    for (let i = 0; i < 4; i++) runner.finish();
    expect(go).not.toHaveBeenCalled();
    runner.finish();
    expect(go).toHaveBeenCalledExactlyOnceWith(['/', 'scene'], { queryParams: { roll: 3 } });
    page.open(null, '3');
    runner.drain();
    expect(view().entry.house).toBe(10);
    page.open(null, '1');
    runner.drain((r) => (r.seed === 2 ? null : 10));
    expect(view().entry.house).toBeNull();
    page.change(edit(1));
    runner.drain();
    expect(view().entry.marks[0].earned).toBe(true);
    TestBed.resetTestingModule();
    const fresh = await visit();
    fresh.page.open(null, '3');
    fresh.runner.drain();
    expect(fresh.view().entry.house).toBe(10);
  });

  it('forgets a rolled best and its history after twenty newer grounds', async () => {
    const { page, runner, view } = await visit();
    page.open(null, '1');
    runner.drain();
    page.change(edit(1));
    runner.drain(() => 2);
    expect(view().entry.confirmed).toBe(2);
    for (let n = 2; n <= 21; n++) {
      page.open(null, String(n));
      runner.drain();
    }
    page.open(null, '1');
    runner.drain();
    expect(view().entry.figures).toEqual([10]);
    expect(view().entry.confirmed).toBe(10);
  });

  it('gives up after eight unsuccessful seeds', async () => {
    const { page, runner, view } = await visit();
    page.roll();
    runner.drain(() => null);
    expect(view()).toMatchObject({ roll: null, empty: true, rolling: false });
    expect(runner.history.filter((r) => r.course.id.startsWith('roll-'))).toHaveLength(8);
  });
});
