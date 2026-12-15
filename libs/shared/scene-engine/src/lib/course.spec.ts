import { createScatteredUnits, createTestScene, createTestStep } from '../../testing/src';
import { type Course, startOf, stepsOf } from './course';
import { distance } from './vectors';

const units = createScatteredUnits(4);
const course: Course = {
  id: 'crossing',
  goal: 'reach',
  scene: createTestScene(units),
  runners: units.slice(1).map((unit) => unit.id),
  steps: [createTestStep('objective.set', [], { x: 60, y: 40 })],
  limit: 2400,
  seeds: [1, 2],
  scatter: 1,
  touch: 1,
  down: 5,
  hand: [],
  house: { cards: [], figure: null },
  marks: [],
};

it('two seeds give different starts within the scatter, moving only runners', () => {
  const [a, b] = course.seeds.map((seed) => startOf(course, seed));
  expect(a.seed).toBe(1);
  expect(b.seed).toBe(2);
  expect(a.units[0]).toEqual(units[0]);
  expect(b.units[0]).toEqual(units[0]);
  for (let i = 1; i < units.length; ++i) {
    expect(a.units[i].position).not.toEqual(b.units[i].position);
    for (const scene of [a, b])
      expect(distance(scene.units[i].position, units[i].position)).toBeLessThanOrEqual(
        course.scatter,
      );
  }
  for (const seed of course.seeds)
    expect(startOf({ ...course, scatter: 0 }, seed).units).toEqual(units);
});

it('keeps the course steps first and gives every runner every parameter at the recorded tick', () => {
  const card = {
    at: 300,
    toolId: 'test',
    kind: 'steer.blend',
    params: { 'arrive-weight': 1, 'slow-radius': 10 },
  };
  expect(stepsOf(course, [card, { ...card, at: 0 }])).toEqual([
    ...course.steps,
    { ...card, selection: course.runners },
    { ...card, at: 0, selection: course.runners },
  ]);
});

it('uses adjacent large seed states before adding the first random increment', () => {
  const high = Number.MAX_SAFE_INTEGER;
  const a = startOf(course, high);
  const b = startOf(course, high - 1);
  expect(a.seed).toBe(high);
  expect(a.units).toEqual(startOf(course, high >>> 0).units);
  for (let i = 1; i < units.length; ++i)
    expect(a.units[i].position).not.toEqual(b.units[i].position);
});
