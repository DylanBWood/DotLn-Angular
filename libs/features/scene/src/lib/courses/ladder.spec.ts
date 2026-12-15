import { type Course, judgeSetup, rolledCourse, type Setup } from '@dotln-angular/scene-engine';

import { loadRailTools } from '../../../testing/src/lib/rail-tools';
import messages from '../../../testing/src/lib/scene-en.json';
import file from '../../testing/fixtures/scene-courses.json';
import { defaultParams, type SceneTool } from '../mappers/tool-mapper';
import { ladderOf, playable } from './ladder';

const { courses, roll } = ladderOf(file);
const [open, door, two, slalom, needles, fire] = courses;
const firstFour = [open, door, two, slalom];
let tools: SceneTool[] = [];
beforeAll(async () => {
  tools = await loadRailTools();
});

const judge = (course: Course, cards: Setup) => judgeSetup(course, cards);
const card = (number: number, patch: Record<string, number> = {}, at = 0) => {
  const tool = tools.find((t) => t.id === 'aifg-a:' + number);
  if (!tool) throw new Error('Missing tool ' + number);
  const { transform } = tool.faces;
  return {
    toolId: tool.id,
    kind: transform.kind,
    at,
    params: { ...defaultParams(transform), ...patch },
  };
};

for (const course of [...courses, roll]) {
  it(
    course.id + ' has messages and only playable cards',
    () => {
      const names: Record<string, Record<string, string>> = messages.scene.courses.names;
      for (const key of ['title', 'watch', 'hint']) expect(names[course.id]?.[key]).toBeTruthy();
      for (const { cards } of [course.house, ...course.marks.map((m) => m.proof)])
        expect(playable(course, tools, cards)).toBe(true);
      expect(course.house.cards).toEqual([222, 112, 131, 134].map((n) => card(n)));
    },
    20000,
  );
}

for (const course of courses) {
  it(
    course.id + ' pins its house and two reachable descending marks',
    () => {
      const [second, third] = course.marks;
      const house = judge(course, course.house.cards);
      expect(house.figure).toBe(course.house.figure);
      for (const mark of course.marks) {
        expect(judge(course, mark.proof.cards).figure).toBe(mark.proof.figure);
        expect(mark.proof.figure).toBeLessThanOrEqual(mark.figure);
      }
      expect(second.proof.figure).toBeGreaterThan(third.figure);
      expect(third.figure).toBeLessThan(second.figure);
      if (course !== needles) {
        expect(house.figure).not.toBeNull();
        expect(second.figure).toBeLessThan(house.figure as number);
        expect(third.figure).toBeLessThanOrEqual((house.figure ?? 0) * 0.75);
      }
      if (firstFour.includes(course)) {
        const identity = (cards: Setup) => cards.map(({ toolId, at }) => [toolId, at]);
        expect(identity(second.proof.cards)).toEqual(identity(course.house.cards));
        expect(second.proof.cards).not.toEqual(course.house.cards);
      }
    },
    30000,
  );
}

it('two needles blocks the house but admits a crowd, a column and a faster proof', () => {
  const cards = needles.house.cards;
  const house = judge(needles, cards);
  expect(house.figure).toBeNull();
  expect(house.attempts.map((r) => r.counts.blocked)).toEqual([20, 20, 20, 20, 20]);
  expect(judge(needles, cards.slice(1)).figure).toBeGreaterThan(needles.marks[0].figure);
  const [second, third] = needles.marks;
  expect(second.proof.cards).toEqual([...cards, card(177, { pattern: 2 })]);
  expect(third.proof.figure).toBeLessThanOrEqual(second.proof.figure * 0.85);
}, 30000);

it('the start of Seek changes what gets through the needles', () => {
  const setup = needles.marks[0].proof.cards;
  const at = (n: number, tick: number) => judge(needles, [...setup, card(n, {}, tick)]).figure;
  const late = at(110, 480);
  expect(late).not.toBeNull();
  expect(late).toBeLessThan(needles.marks[0].proof.figure);
  expect(at(110, 0)).toBeGreaterThanOrEqual(2 * (late ?? 0));
  expect(at(222, 480)).toBeNull();
}, 30000);

it('the two proofs keep more runners standing under fire', () => {
  const losses = (cards: Setup) =>
    judge(fire, cards).attempts.reduce((n, r) => n + r.counts.down, 0) / fire.seeds.length;
  const house = losses(fire.house.cards);
  expect(house).toBeGreaterThanOrEqual(4);
  expect(losses(fire.marks[0].proof.cards)).toBeLessThan(house);
  expect(losses(fire.marks[1].proof.cards)).toBeLessThanOrEqual(2);
}, 30000);

it('no third proof earns every opening course’s third mark', () => {
  for (const source of firstFour) {
    const results = firstFour.map((course) => judge(course, source.marks[1].proof.cards).figure);
    expect(results.every((r, i) => r !== null && r <= firstFour[i].marks[1].figure)).toBe(false);
  }
}, 60000);

it('has an interior valley and a cliff at the door', () => {
  const weights = Array.from({ length: 17 }, (_, i) => Math.round((i * 100) / 16) / 20);
  const prices = weights.map(
    (weight) =>
      judge(door, [...door.house.cards.slice(0, 3), card(134, { 'avoidance-weight': weight })])
        .figure ?? Infinity,
  );
  const lowest = Math.min(...prices);
  expect(Number.isFinite(lowest)).toBe(true);
  for (const index of [0, 16]) {
    expect(Number.isFinite(prices[index])).toBe(true);
    expect(prices[index]).toBeGreaterThanOrEqual(lowest * 1.2);
  }
  expect(
    judge(door, [
      ...door.house.cards.slice(0, 2),
      card(131, { 'separation-weight': 0 }),
      door.house.cards[3],
    ]).figure,
  ).toBeNull();
}, 60000);

it('the house finishes every start on at least thirty of the first forty rolls', () => {
  const rolls = Array.from({ length: 40 }, (_, i) => rolledCourse(i + 1, roll));
  const finished = rolls.filter((course) => judge(course, course.house.cards).figure !== null);
  expect(finished.length).toBeGreaterThanOrEqual(30);
}, 120000);
