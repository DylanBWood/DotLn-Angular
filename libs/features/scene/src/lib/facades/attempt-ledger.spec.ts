import { HeldRunner } from '../../../testing/src/lib/held-runner';
import file from '../../testing/fixtures/scene-courses.json';
import { ladderOf } from '../courses/ladder';
import { attempt, type Request } from '../models/attempt-runner';
import { AttemptLedger } from './attempt-ledger';

const course = ladderOf(file).courses[0];
const request = (seed: number): Request => ({ ...attempt(course, [], seed), want: 'result' });
const draw = (seed: number): Request => ({
  ...attempt(course, [], seed),
  want: 'drawing',
  tick: 0,
});

it.each([true, false])('six attempts started in a row take lane turns with curve %s', (curve) => {
  const runner = new HeldRunner();
  const ledger = new AttemptLedger(runner, () => undefined);
  ledger.show(course.id, [1, 2, 3].map(request));
  ledger.keep([11, 12, 13].map(request));
  if (curve) ledger.curve([21, 22, 23].map(request));
  runner.drain();
  expect(runner.history.slice(0, 6).map((r) => r.seed)).toEqual(
    curve ? [1, 11, 21, 2, 12, 22] : [1, 11, 2, 12, 3, 13],
  );
});

it('drops unsent intermediate input but finishes the one with the runner', () => {
  const runner = new HeldRunner();
  const ledger = new AttemptLedger(runner, () => undefined);
  for (let seed = 1; seed <= 10; seed++) ledger.show(course.id, [draw(seed)]);
  runner.finish();
  expect(ledger.drawing(draw(1), 0)?.frame.frameNo).toBe(0);
  expect(runner.history.map((r) => r.seed)).toEqual([1, 10]);
});

it.each([1, 2])('answers a backtrack with room for %i drawings', (drawings) => {
  const runner = new HeldRunner();
  const ledger = new AttemptLedger(runner, () => undefined, { drawings });
  const show = (n: number) => ledger.show(course.id, [draw(n), request(n + 10)]);
  show(1);
  runner.drain();
  show(2);
  runner.drain();
  runner.history.length = 0;
  show(1);
  expect(runner.history).toEqual(drawings === 2 ? [] : [draw(1)]);
  runner.drain();
  expect(ledger.drawing(draw(1), 0)).toBeDefined();
});

it('evicts the fourth result separately and never takes a result for a drawing', () => {
  const runner = new HeldRunner();
  const ledger = new AttemptLedger(runner, () => undefined, { results: 3 });
  ledger.curve([1, 2, 3, 4].map(request));
  runner.drain();
  ledger.curve([]);
  expect(ledger.result(request(1))).toBeUndefined();
  expect(ledger.result(request(2))).toBeDefined();
  ledger.show(course.id, [draw(2), request(1)]);
  runner.drain();
  expect(runner.history.slice(-2)).toEqual([draw(2), request(1)]);
});

it('refreshes both recencies when demand returns to a cached pair', () => {
  const runner = new HeldRunner();
  const ledger = new AttemptLedger(runner, () => undefined, { results: 2, drawings: 2 });
  for (const seed of [1, 2, 1, 3, 1]) {
    ledger.show(course.id, [draw(seed), request(seed)]);
    runner.drain();
  }
  expect(runner.history).toEqual([1, 2, 3].map(draw));
  expect(ledger.result(request(2))).toBeUndefined();
  expect(ledger.drawing(draw(2), 0)).toBeUndefined();
});

it('retains the active curve and the shorter reference finish through a long drag', () => {
  const runner = new HeldRunner();
  const ledger = new AttemptLedger(runner, () => undefined, { results: 10 });
  const ghost = request(11);
  ledger.protect(request(1), 0, ghost);
  ledger.keep([{ ...ghost, want: 'recording' }]);
  runner.finish(undefined, 4, 60);
  const curve = [21, 22, 23].map(request);
  ledger.curve(curve);
  runner.drain();
  for (let n = 31; n < 60; n++) {
    ledger.show(course.id, [request(n)]);
    runner.drain();
  }
  expect(ledger.result(ghost)?.tick).toBe(60);
  expect(ledger.recording(ghost)?.at(-1)?.frameNo).toBe(60);
  expect(curve.map((r) => ledger.result(r)?.seed)).toEqual([21, 22, 23]);
  expect(runner.history.filter((r) => r.seed < 30)).toHaveLength(4);
  expect(ledger.result(request(31))).toBeUndefined();
});

it('lets abandoned replays finish without collecting all their parts', () => {
  const runner = new HeldRunner(6);
  const ledger = new AttemptLedger(runner, () => undefined);
  for (const seed of [1, 2, 3, 4]) {
    ledger.protect(request(seed), 0, request(1));
    ledger.show(course.id, [{ ...request(seed), want: 'recording' }]);
  }
  for (const job of runner.queue) runner.part(job, 0, 120);
  expect([1, 2, 3, 4].map((n) => ledger.recording(request(n))?.length)).toEqual([
    120,
    undefined,
    undefined,
    120,
  ]);
  runner.drain();
  expect([1, 2, 3, 4].map((n) => ledger.result(request(n))?.seed)).toEqual([1, 2, 3, 4]);
  expect(ledger.recording(request(2))).toBeUndefined();
});

it('separates a roll from a namesake ladder entry and normalizes the order of parameter fields', () => {
  const other = { ...course, marks: [] };
  const cards = course.house.cards;
  const reordered = cards.map(({ kind, params, toolId, at }) => ({
    at,
    toolId,
    kind,
    params: Object.fromEntries(Object.entries(params).reverse()),
  }));
  const key = attempt(course, cards, 1).key;
  expect(attempt(other, cards, 1).key).not.toBe(key);
  expect(attempt(course, reordered, 1).key).toBe(key);
  expect(attempt(course, [...cards].reverse(), 1).key).not.toBe(key);
});

it('a late first reply cannot evict the second of three demands', () => {
  const runner = new HeldRunner(3);
  const ledger = new AttemptLedger(runner, () => undefined, { results: 2, drawings: 2 });
  for (const n of [1, 2, 3]) ledger.show(course.id, [draw(n)]);
  const [one, two, three] = runner.queue;
  for (const job of [two, three, one]) runner.finish(job);
  expect(ledger.result(draw(1))).toBeUndefined();
  expect(ledger.drawing(draw(1), 0)).toBeUndefined();
  ledger.show(course.id, [draw(2), request(2)]);
  expect(runner.queue).toEqual([]);
});

it('keeps a second late reply for another tick in its original result position', () => {
  const runner = new HeldRunner(4);
  const ledger = new AttemptLedger(runner, () => undefined, { results: 2 });
  const first = attempt(course, [], 1);
  for (const tick of [0, 150]) ledger.show(course.id, [{ ...first, want: 'drawing', tick }]);
  for (const n of [2, 3]) ledger.show(course.id, [draw(n)]);
  const [one, otherTick, two, three] = runner.queue;
  for (const job of [one, two, three, otherTick]) runner.finish(job);
  expect(ledger.result(first)).toBeUndefined();
  expect(ledger.result(draw(2))?.seed).toBe(2);
  expect(ledger.result(draw(3))?.seed).toBe(3);
  expect(ledger.drawing(first, 150)?.frame.frameNo).toBe(150);
});
