import { createTestScene, createTestStep, createTestUnit } from '../../testing/src';
import { applyStep, isSafeStep, nextShapeNumber } from './interpreter';
import { advance, createSimulation, frameOf } from './simulation';

const start = createSimulation(
  createTestScene([createTestUnit('a', { position: { x: 10, y: 20 } })]),
);
const place = (props = {}) =>
  createTestStep('field.prop', [], { x: 35, y: 20, shape: 9, prop: 0, ...props });
const objective = createTestStep('objective.set', [], { x: 60, y: 20 });
const path = createTestStep('path.find', ['a']);

it('leaves geometry and every existing route intact when placing a prop', () => {
  const state = applyStep(applyStep(start, objective).state, path).state;
  const placed = applyStep(state, place()).state;
  expect(placed.geometry).toBe(state.geometry);
  expect(placed.units[0].route).not.toBeNull();
  expect(placed.units[0].route).toBe(state.units[0].route);
  expect(frameOf(placed).props).toEqual([
    { shape: 9, kind: 'cookfire', position: { x: 35, y: 20 }, places: 3, useSeconds: 3 },
  ]);
  expect(
    applyStep(applyStep(applyStep(start, place()).state, objective).state, path).state.units,
  ).toEqual(state.units);
  let walked = placed;
  for (let i = 0; i < 600; i++) walked = advance(walked);
  expect(walked.units[0].position.x).toBeGreaterThan(55);
});

it('lets a streak pass straight through a prop', () => {
  const fired = applyStep(
    applyStep(start, objective).state,
    createTestStep('combat.fire', ['a'], { target: 0, 'bullet-speed': 60 }),
  ).state;
  let state = applyStep(fired, place()).state;
  for (let i = 0; i < 32; i++) state = advance(state);
  expect(state.bullets.some((b) => b.position.x > 35)).toBe(true);
});

it('numbers shapes past props, walls and future steps, replacing and clearing by number', () => {
  const placed = applyStep(start, place()).state;
  expect(nextShapeNumber(placed.geometry, [], placed.props)).toBe(10);
  expect(nextShapeNumber(placed.geometry, [place({ shape: 22 })], placed.props)).toBe(23);
  const replaced = applyStep(placed, place({ prop: 1 })).state;
  expect(replaced.props.map((p) => p.kind)).toEqual(['bunk']);
  expect(applyStep(replaced, createTestStep('field.clear', [], { shape: 9 })).state.props).toEqual(
    [],
  );
  const wall = applyStep(placed, createTestStep('field.wall', [])).state;
  expect(wall.geometry.walls[0].shape).toBe(10);
  expect(applyStep(wall, createTestStep('field.clear', [])).state.props).toEqual([]);
});

it.each([
  { prop: -1 },
  { prop: 4 },
  { prop: 0.5 },
  { places: 0 },
  { places: 1.1 },
  { 'use-seconds': 0.09 },
])('refuses unsafe prop %o', (params) => {
  expect(isSafeStep(place(params))).toBe(false);
  expect(applyStep(start, place(params)).state).toBe(start);
});

it('clears props without replanning when there is no blocking geometry', () => {
  const routed = applyStep(applyStep(start, objective).state, path).state;
  const placed = applyStep(routed, place()).state;
  const cleared = applyStep(placed, createTestStep('field.clear', [])).state;
  expect(cleared.geometry).toBe(placed.geometry);
  expect(cleared.units[0].route).toBe(placed.units[0].route);
  expect(cleared.props).toEqual([]);
});

it('refuses to give a prop the number of a live wall or obstacle', () => {
  for (const kind of ['field.wall', 'field.obstacle']) {
    const before = applyStep(start, createTestStep(kind, [], { shape: 9 })).state;
    const result = applyStep(before, place());
    expect(result.refusal?.reason).toContain('9');
    expect(result.state).toBe(before);
  }
});

it('leaves unrelated numeric parameters in earlier compositions alone', () => {
  const unused = {
    places: 0,
    prop: -1,
    'use-seconds': 0,
    'rest-rate': -1,
    'press-level': 110,
    'utility-power': 0,
  };
  expect(isSafeStep(createTestStep('field.wall', [], unused))).toBe(true);
  expect(isSafeStep(createTestStep('mind.goals', ['a'], { 'rest-rate': -1 }))).toBe(false);
  expect(isSafeStep(createTestStep('mind.select', ['a'], { 'utility-power': 0 }))).toBe(false);
});
