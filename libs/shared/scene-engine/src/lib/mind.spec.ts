import {
  createScatteredUnits,
  createTestScene,
  createTestStep as step,
  createTestUnit,
} from '../../testing/src';
import { hashFrame } from './hash';
import { applyStep } from './interpreter';
import { measure } from './metrics';
import { lineAt, stageOf } from './mind';
import { startRun } from './run';
import { advance, createSimulation, frameOf, isAtRest } from './simulation';
import { runTrial } from './trial';
import type { CompositionStep, Levels, SimulationState } from './types';

function mindOf(unit: SimulationState['units'][number]) {
  assert.isNotNull(unit.mind);
  return unit.mind;
}

const base = (x = 20, y = 20) =>
  createSimulation(createTestScene([createTestUnit('a', { position: { x, y } })]));
const act = (state: SimulationState, ...steps: CompositionStep[]) =>
  steps.reduce((s, item) => applyStep(s, item).state, state);
const goals = step('mind.goals', ['a']);
function run(state: SimulationState, ticks: number) {
  let current = state;
  for (let i = 0; i < ticks; i++) current = advance(current);
  return current;
}

it('starts with the rail defaults whether goals or a selection rule comes first', () => {
  for (const first of [goals, step('mind.select', ['a'])]) {
    expect(mindOf(act(base(), first).units[0])).toMatchObject({
      rates: { food: 4, rest: 2, company: 3, fun: 2.5 },
      press: 50,
      rule: 'simple',
    });
  }
});

it('starts every unit at the same levels on replay, bounded by the press level', () => {
  const units = createScatteredUnits(12);
  const give = step(
    'mind.goals',
    units.map((u) => u.id),
    { 'press-level': 30 },
  );
  const start = () => act(createSimulation(createTestScene(units)), give);
  const state = start();
  expect(state.units).toEqual(start().units);
  expect(new Set(state.units.map((u) => u.mind?.levels.food)).size).toBe(12);
  for (const u of state.units)
    expect(Math.max(...Object.values(mindOf(u).levels))).toBeLessThanOrEqual(30);
  expect(
    act(state, step('mind.goals', [units[0].id], { 'press-level': 10 })).units[0].mind?.levels,
  ).toEqual(state.units[0].mind?.levels);
});

it('raises needs by their rates and rests only at the ceiling or with no further rise', () => {
  expect(base().units[0].mind).toBeNull();
  const start = act(base(), goals);
  const after = run(start, 60);
  for (const key of ['food', 'rest', 'company', 'fun'] as const)
    expect(mindOf(after.units[0]).levels[key] - mindOf(start.units[0]).levels[key]).toBeCloseTo(
      mindOf(start.units[0]).rates[key],
    );
  expect(isAtRest(after)).toBe(false);
  const full = run(after, 3100);
  expect(full.units[0].mind?.levels).toEqual({ food: 100, rest: 100, company: 100, fun: 100 });
  expect(isAtRest(full)).toBe(true);
  const idle = run(act(base(), step('mind.goals', ['a'], { 'rest-rate': 0 })), 2600);
  expect(mindOf(idle.units[0]).levels.rest).toBeLessThan(100);
  expect(isAtRest(idle)).toBe(true);
});

const fire = step('field.prop', [], { prop: 0, shape: 1, x: 70, y: 20 });
const hungry = step('mind.goals', ['a'], {
  'press-level': 0,
  'food-rate': 20,
  'rest-rate': 0,
  'company-rate': 0,
  'fun-rate': 0,
});

function until(state: SimulationState, done: (current: SimulationState) => boolean) {
  let current = state;
  for (let i = 0; i < 3000; i++) {
    if (done(current)) return current;
    current = advance(current);
  }
  throw Error(
    'Timed out at ' +
      JSON.stringify(current.units.map((u) => [u.position, u.errand, u.stallFrames])),
  );
}

it('walks to the cookfire, uses it and leaves relieved', () => {
  const start = act(base(), fire, hungry);
  const going = advance(start);
  expect(going.units[0].velocity.x).toBeGreaterThan(0);
  const served = until(going, (s) => s.units[0].errand?.began != null);
  const end = until(served, (s) => !s.units[0].errand);
  expect(end.tick - served.tick).toBe(180);
  expect(mindOf(end.units[0]).levels.food).toBeCloseTo(mindOf(served.units[0]).levels.food - 15);
});

const bench = step('field.prop', [], { prop: 2, shape: 2, x: 23, y: 20 });
const utility = step('mind.select', ['a'], { 'utility-power': 2 });
const timing = step('mind.select', ['a'], { 'utility-power': 2, 'time-weight': 1 });
const little = step('field.prop', [], { ...fire.params, 'use-seconds': 0.2 });
function primed(values: Partial<Levels> = {}, state = base()): SimulationState {
  const given = act(state, goals);
  return {
    ...given,
    units: given.units.map((unit) => ({
      ...unit,
      mind: { ...mindOf(unit), levels: { food: 80, company: 70, rest: 0, fun: 0, ...values } },
    })),
  };
}
const picked = (s: SimulationState, ...steps: CompositionStep[]) =>
  advance(act(s, ...steps)).units[0].errand?.prop.shape;

it('picks the most pressing need or the larger total relief', () => {
  expect(picked(primed(), little, bench)).toBe(1);
  expect(picked(primed(), little, bench, utility)).toBe(2);
});

it('charges the rise in company during a rest only under utility', () => {
  const bunk = step('field.prop', [], { prop: 1, shape: 1, x: 30, y: 20 });
  const state = primed({ food: 0, rest: 83, company: 80 });
  expect(picked(state, bunk, bench)).toBe(1);
  expect(picked(state, bunk, bench, utility)).toBe(2);
});

it('counts walking time with Timing and agrees with utility at zero weight', () => {
  const state = primed({ food: 76, company: 75 });
  const far = step('field.prop', [], { ...fire.params, x: 115 });
  expect(picked(state, far, bench, utility)).toBe(1);
  expect(picked(state, far, bench, timing)).toBe(2);
  expect(
    picked(state, far, bench, step('mind.select', ['a'], { 'utility-power': 2, 'time-weight': 0 })),
  ).toBe(1);
});

it('marks one seed parting at the choice and compares discontentment', () => {
  const branchA = { label: 'A', steps: [little, bench] };
  const branchB = { label: 'B', steps: [...branchA.steps, utility] };
  const start = { ...startRun(base().definition, branchB.steps), simulation: primed() };
  const compare = () =>
    runTrial({ start, branchA, branchB, id: 'rule', frames: 90, sampleEvery: 1, focus: [] }).trial;
  const trial = compare();
  expect(trial).toEqual(compare());
  expect(trial.firstDivergenceFrame).toBe(1);
  expect(trial.metrics.discontentment.a).not.toEqual(trial.metrics.discontentment.b);
});

it('reports the same series for different powers until needs actually differ', () => {
  const branch = (power: number) => ({
    label: String(power),
    steps: [goals, step('mind.select', ['a'], { 'utility-power': power })],
  });
  const branchA = branch(2);
  const branchB = branch(4);
  const start = startRun(base().definition, branchB.steps);
  expect([branchA, branchB].map(({ steps }) => act(base(), ...steps).units[0].mind?.power)).toEqual(
    [2, 4],
  );
  const { trial } = runTrial({
    start,
    branchA,
    branchB,
    id: 'powers',
    frames: 100,
    sampleEvery: 10,
    focus: [],
  });
  expect(trial.metrics.discontentment.a[1]).toBeGreaterThan(0);
  expect(trial.metrics.discontentment.a).toEqual(trial.metrics.discontentment.b);
});

it('measures every power in shares squared, over minds only', () => {
  for (const power of [2, 4]) {
    const state = act(
      primed({ food: 50, rest: 20, company: 0, fun: 80 }),
      step('mind.select', ['a'], { 'utility-power': power }),
    );
    expect(measure(state).discontentment).toBeCloseTo(0.93);
    expect(measure(primed({ food: 60, rest: 20, company: 0, fun: 80 })).discontentment).toBeCloseTo(
      1.04,
    );
  }
});

const near = step('field.prop', [], {
  prop: 0,
  x: 21,
  y: 20,
  shape: 1,
  places: 1,
  'use-seconds': 1,
});
const other = step('field.prop', [], { ...near.params, x: 40, shape: 2 });
const clear = step('field.clear', [], { shape: 1 });
const wall = step('field.wall', [], { x1: 22, x2: 22, y1: 0, y2: 35, shape: 7 });
const point = step('objective.set', [], { x: 20, y: 20 });
const send = step('steer.blend', ['a'], { 'arrive-weight': 1 });

function crowd(size: number, x = 20) {
  const units = Array.from({ length: size }, (_, i) =>
    createTestUnit(String(i), { position: { x: x - (i % 3), y: 20 + Math.floor(i / 3) * 2 } }),
  );
  const ids = units.map((u) => u.id);
  return act(
    createSimulation(createTestScene(units)),
    step('mind.goals', ids, hungry.params),
    step('steer.blend', ids, { 'separation-weight': 1 }),
    near,
  );
}

it('serves all twelve separated walkers in arrival order, with ties by roster', () => {
  const state = crowd(12, 70);
  const arrived: string[] = [];
  const served: string[] = [];
  const next = until(state, (s) => {
    const { using } = lineAt(s.units, s.props[0]);
    expect(using.length).toBeLessThanOrEqual(1);
    for (const unit of s.units) {
      if (unit.errand?.arrived === s.tick) arrived.push(unit.id);
      if (unit.errand?.began === s.tick) served.push(unit.id);
    }
    return new Set(served).size === 12;
  });
  expect(next.tick).toBeGreaterThan(600);
  expect(new Set(arrived).size).toBe(12);
  // The first customer can get hungry and arrive again before the last has reached the queue.
  expect(served).toEqual(arrived.slice(0, served.length));
});

it('steps around a stationary neighbour on the way to food, even without a steering tool', () => {
  const bystander = { x: 43, y: 20 };
  const units = [
    createTestUnit('a', { position: { x: 20, y: 20 } }),
    createTestUnit('b', { position: bystander }),
  ];
  const state = act(createSimulation(createTestScene(units)), hungry, fire);
  const after = until(state, (current) => {
    expect(measure(current).collisions).toBe(0);
    expect(current.units[1].position).toEqual(bystander);
    return current.units[0].errand?.began != null;
  });
  expect(after.units[0].position.x).toBeGreaterThan(60);
});

it('keeps an occupied place marked arrived when the line shrinks', () => {
  const full = advance(crowd(3, 28));
  const first = full.units[0];
  expect(first.errand?.began).toBe(1);
  const alone = run({ ...full, units: [first] }, 30);
  expect(frameOf(alone).units[0].activity).toBe('arrived');
  expect(alone.units[0].stallFrames).toBe(0);
});

it('ends a complete use and gives the next turn to the longest waiting piece', () => {
  const state = advance(crowd(3));
  expect(lineAt(state.units, state.props[0]).waiting.map((u) => u.id)).toEqual(['1', '2']);
  const next = run(state, 60);
  expect(next.units[0].errand).toBeNull();
  expect(next.units[1].errand?.began).toBe(61);
  expect(next.units[1].position).toEqual(state.units[1].position);
});

it('frees a place immediately on knockout', () => {
  const state = advance(crowd(3));
  const next = advance({
    ...state,
    bullets: [
      {
        owner: '2',
        position: state.units[0].position,
        velocity: { x: 1, y: 0 },
        radius: 0.1,
        rangeLeft: 1,
        drag: 0,
        knockoutHits: 1,
        damage: 0,
        critical: false,
        framesLeft: null,
      },
    ],
  });
  expect(next.units[0].down).toBe(true);
  expect(next.units[0].errand).toBeNull();
  expect(next.units[1].errand?.began).toBe(next.tick);
});

it('splits a full queue without resetting a user or the arrival ticks of stayers', () => {
  const before = advance(crowd(5));
  expect(lineAt(before.units, before.props[0]).waiting).toHaveLength(4);
  const after = advance(act(before, other));
  expect(after.units[0].errand).toBe(before.units[0].errand);
  expect(after.units.some((u) => u.errand?.prop.shape === 2)).toBe(true);
  const stayers = lineAt(after.units, after.props[0]).waiting;
  expect(stayers.length).toBeGreaterThan(0);
  expect(stayers.every((u) => u.errand?.arrived === 1)).toBe(true);
});

it.each([clear, step('field.clear', [])])(
  'ends unfinished uses and waits on clear %#',
  (remove) => {
    const stopped = act(advance(crowd(3)), remove);
    expect(stopped.units.every((u) => !u.errand)).toBe(true);
    expect(advance(act(stopped, other)).units.every((u) => u.errand?.prop.shape === 2)).toBe(true);
  },
);

it('keeps existing routes when the same destination wins after a placement', () => {
  const before = advance(act(primed(), wall, fire));
  const after = advance(act(before, step('field.prop', [], { ...bench.params, x: 90 })));
  expect(after.units[0].route?.waypoints).toBe(before.units[0].route?.waypoints);
  expect(after.units[0].route?.replans).toBe(0);
});

it('drops a lost route on replacement, or when sealed off', () => {
  const walking = advance(act(primed(), wall, fire));
  expect(walking.units[0].route?.status).toBe('following');
  const replaced = act(walking, step('field.prop', [], { prop: 1, shape: 1, x: 90, y: 20 }));
  expect(replaced.units[0].errand).toBeNull();
  expect(advance(replaced).units[0].route).toBeNull();
  const sealed = act(walking, step('field.wall', [], { ...wall.params, y2: 80 }));
  expect(advance(sealed).units[0].errand).toBeNull();
  expect(advance(act(sealed, bench)).units[0].position).toEqual(advance(sealed).units[0].position);
});

it('leaves a prop an unreachable unit cannot use and tries again after a step', () => {
  const none = run(act(primed(), fire, step('field.wall', [], { ...wall.params, y2: 80 })), 120);
  expect(none.units[0].position).toEqual({ x: 20, y: 20 });
  expect(picked(none, step('field.clear', [], { shape: 7 }))).toBe(1);
  const full = run(act(base(), goals), 3100);
  const awake = act(full, near);
  expect(isAtRest(awake)).toBe(false);
  expect(advance(awake).units[0].errand?.began).toBe(awake.tick + 1);
});

it('orders same-tick choices by wait, then distance, then shape', () => {
  const start = act(crowd(3), other);
  expect(advance(start).units.map((u) => u.errand?.prop.shape)).toEqual([1, 2, 1]);
  expect(picked(primed(), step('field.prop', [], { ...near.params, shape: 5 }), near)).toBe(1);
});

it('counts queued turns in Timing even when the first prop gives greater relief', () => {
  const state = crowd(6);
  // Every earlier chooser wants the larger meal, leaving the shorter one free.
  const waiting = {
    ...state,
    units: state.units.map((unit) => ({
      ...unit,
      mind: { ...mindOf(unit), levels: { food: 80, rest: 0, fun: 0, company: 0 } },
    })),
  };
  const smaller = step('field.prop', [], { ...other.params, x: 24, 'use-seconds': 0.9 });
  const choices = (rule: CompositionStep) =>
    advance(act(waiting, smaller, { ...rule, selection: ['5'] })).units.map(
      (u) => u.errand?.prop.shape,
    );
  expect(choices(utility)).toEqual([1, 1, 1, 1, 1, 1]);
  expect(choices(timing)).toEqual([1, 1, 1, 1, 1, 2]);
});

it('settles when no reachable prop can ease a pressing need, under all three rules', () => {
  const waiting = primed({ food: 100, company: 0 });
  const freeze = step('mind.goals', ['a'], {
    'food-rate': 0,
    'rest-rate': 0,
    'company-rate': 0,
    'fun-rate': 0,
  });
  for (const rule of [step('mind.select', ['a']), utility, timing]) {
    const state = act(waiting, freeze, bench, rule);
    expect(advance(state).units[0].errand).toBeNull();
    expect(isAtRest(state)).toBe(true);
  }
});

it('retries as a new need reaches its threshold even on the last tick of growth', () => {
  const almost = primed({ food: 99.7, rest: 100, company: 100, fun: 100 });
  const busy = act(almost, step('mind.goals', ['a'], { 'press-level': 100 }), near);
  const searching = advance(busy);
  expect(mindOf(searching.units[0]).retryAt).toBeGreaterThan(5);
  const full = run(searching, 4);
  expect(mindOf(full.units[0]).levels.food).toBe(100);
  expect(full.units[0].errand?.prop.kind).toBe('cookfire');
  expect(isAtRest(full)).toBe(false);
});

it('caps hunger after the walk before predicting the benefit of a meal', () => {
  const state = act(
    primed({ food: 99, company: 80 }),
    step('mind.goals', ['a'], {
      'company-rate': 0,
      'rest-rate': 0,
      'fun-rate': 0,
    }),
  );
  const distant = step('field.prop', [], { ...fire.params, x: 116 });
  // Eight seconds of walking can raise 99 to 100. The meal then brings it down to 37.
  expect(picked(state, distant, bench, timing)).toBe(1);
});

it('keeps a blocked driver out of the arrival count during a reachable errand', () => {
  const start = createSimulation(
    createTestScene([
      createTestUnit('a', { position: { x: 10, y: 20 } }),
      createTestUnit('b', { position: { x: 90, y: 20 } }),
    ]),
  );
  const sent = act(
    start,
    step('field.wall', [], { x1: 50, x2: 50, y1: 0, y2: 80, shape: 7 }),
    step('objective.set', [], { x: 90, y: 20 }),
    { ...send, selection: ['a', 'b'] },
    step('mind.goals', ['a', 'b'], hungry.params),
    near,
    { ...fire, params: { ...fire.params, shape: 2 } },
  );
  expect(sent.units[0].route?.status).toBe('blocked');
  const busy = advance(sent);
  expect(busy.units[0].errand?.prop.shape).toBe(1);
  expect(busy.objective?.arrivedAt).toBe(1);
  expect(advance(busy).units[1].errand).not.toBeNull();
});

it('keeps the wander draw when a neighbour deflects the step', () => {
  const walker = createTestUnit('a', { position: { x: 20, y: 20 }, velocity: { x: 12, y: 0 } });
  const bystander = createTestUnit('b', { position: { x: 21.02, y: 20 } });
  const travel = (units: (typeof walker)[]) =>
    advance(
      act(
        createSimulation(createTestScene(units)),
        hungry,
        fire,
        step('steer.blend', ['a'], { 'wander-weight': 0.1 }),
      ),
    ).units[0];
  const alone = travel([walker]);
  const together = travel([walker, bystander]);
  expect(together.position).not.toEqual(alone.position);
  expect(together.wanderSeed).toBe(alone.wanderSeed);
  expect(together.wanderAngle).toBe(alone.wanderAngle);
});

it('treats zero as already satisfied even at a zero threshold', () => {
  const flat = step('mind.goals', ['a'], { ...hungry.params, 'food-rate': 0 });
  for (const rule of [step('mind.select', ['a']), utility, timing]) {
    const state = act(base(), flat, bench, rule);
    expect(advance(state).units[0].errand).toBeNull();
    expect(isAtRest(state)).toBe(true);
  }
});

it('allows utility to prefer a large benefit just below the threshold once action is warranted', () => {
  const state = primed({ food: 55, company: 49 });
  expect(picked(state, little, bench)).toBe(1);
  expect(picked(state, little, bench, utility)).toBe(2);
  expect(picked(state, little, bench, timing)).toBe(2);
});

it.each([
  [3.7, 222],
  [3.7000001, 223],
])('uses a prop for %s seconds, rounded up to whole ticks', (use, ticks) => {
  const hot = step('field.prop', [], { ...near.params, 'use-seconds': use });
  const began = advance(act(primed(), hot));
  expect(began.units[0].errand?.began).toBe(began.tick);
  const done = until(began, (s) => !s.units[0].errand);
  expect(done.tick - began.tick).toBe(ticks);
});

it('breaks a tie for a waiting customer by distance when a nearer fire opens', () => {
  const here = step('field.prop', [], { ...near.params, x: 25 });
  const there = step('field.prop', [], { ...other.params, x: 20 });
  const waiting = run(act(crowd(2), here), 60);
  expect(waiting.units[1].errand?.arrived).toBe(1);
  expect(waiting.units[1].errand?.began).toBeNull();
  const next = advance(act(waiting, there));
  expect(next.units[1].errand).toMatchObject({ prop: { shape: 2 }, began: 61 });
});

it('charges no remaining walk when a waiting customer stays put', () => {
  // One turn at the current fire costs 1s. The other takes just over 1s to reach.
  const here = step('field.prop', [], { ...near.params, x: 25 });
  const there = step('field.prop', [], { ...other.params, x: 32 });
  const queue = act(crowd(2), here, { ...timing, selection: ['1'] });
  const waiting = advance(queue);
  expect(waiting.units[1].errand?.arrived).toBe(1);
  const reconsidered = advance(act(waiting, there));
  expect(reconsidered.units[1].errand?.arrived).toBe(1);
});

it('keeps a returning traveller out of the arrival clock reopened by a new driver', () => {
  const start = createSimulation(
    createTestScene([
      createTestUnit('a', { position: { x: 20, y: 20 } }),
      createTestUnit('b', { position: { x: 20, y: 22 } }),
    ]),
  );
  const sent = act(start, point, send, hungry, fire);
  const back = until(sent, (s) => s.units[0].errand?.ended != null);
  const joined = act(back, { ...send, selection: ['b'] });
  expect(joined.objective?.arrivedAt).toBeNull();
  const settled = until(joined, (s) => s.objective?.arrivedAt != null);
  expect(settled.units[0].errand?.ended).toBe(back.tick);
  expect(settled.units[0].position.x).toBeGreaterThan(40);
});

it('includes a mind added on the final sample in the comparison', () => {
  const branchB = { label: 'after', steps: [{ ...goals, at: 10 }] };
  const { trial } = runTrial({
    id: 'last',
    start: startRun(base().definition, branchB.steps),
    branchA: { label: 'before', steps: [] },
    branchB,
    frames: 10,
    sampleEvery: 10,
    focus: [],
  });
  expect(trial.firstDivergenceFrame).toBe(10);
  expect(trial.metrics.discontentment.b[1]).toBeGreaterThan(0);
});

it('takes the long way round even when the body alone clips the end of a wall', () => {
  for (const y of [20, 35.8]) {
    const state = advance(
      act(primed({}, base(20, y)), wall, step('field.prop', [], { ...fire.params, x: 24, y })),
    );
    expect(state.units[0].errand?.arrived).toBeNull();
    const reached = until(state, (s) => s.units[0].errand?.began != null);
    expect(reached.tick).toBeGreaterThan(1);
  }
});

it('never grants service to a unit held up far away', () => {
  const immobile = createSimulation(
    createTestScene([createTestUnit('a', { position: { x: 10, y: 20 }, maxSpeed: 0 })]),
  );
  const stuck = run(act(immobile, fire, hungry), 90);
  expect(stuck.units[0].stallFrames).toBeGreaterThan(30);
  expect(stuck.units[0].errand?.arrived).toBeNull();
  expect(isAtRest(stuck)).toBe(false);
});

it.each([clear, step('field.prop', [], { prop: 1, shape: 1, x: 50, y: 20 })])(
  'returns past a wall before choosing again after a used prop changes %#',
  (change) => {
    const cook = step('field.prop', [], { ...near.params, x: 24 });
    const bunk = step('field.prop', [], { prop: 1, shape: 3, x: 60, y: 20 });
    const start = act(primed({ food: 95, rest: 75 }), point, send, wall, cook, bunk);
    const returning = until(start, (s) => s.units[0].errand?.ended != null);
    const changed = act(returning, change);
    expect(changed.units[0].errand?.prop.kind).toBe('cookfire');
    const back = until(changed, (s) => !s.units[0].errand);
    expect(back.tick).toBeGreaterThan(returning.tick + 1);
    expect(back.units[0].position.x).toBeLessThan(22);
    expect(advance(back).units[0].errand?.prop.kind).toBe('bunk');
  },
);

it('drops an errand for a new order and resumes once the group arrives', () => {
  const onWay = advance(act(primed(), fire, send));
  expect(onWay.units[0].errand).not.toBeNull();
  const sent = act(onWay, step('objective.set', [], { x: 10, y: 20 }));
  expect(sent.units[0].errand).toBeNull();
  const there = until(sent, (s) => s.objective?.arrivedAt != null);
  expect(there.units[0].errand).toBeNull();
  expect(advance(there).units[0].errand).not.toBeNull();
});

it.each(['formation.fixed', 'formation.twoLevel'])(
  'holds a place in %s while needs rise',
  (kind) => {
    const onWay = advance(act(primed(), fire));
    const held = run(act(onWay, step(kind, ['a'])), 60);
    expect(held.units[0].errand).toBeNull();
    expect(mindOf(held.units[0]).levels.food).toBeGreaterThan(mindOf(onWay.units[0]).levels.food);
  },
);

it('changes no empty-field movement below the press level', () => {
  for (const steps of [[], [send, point], [step('steer.blend', ['a'], { 'wander-weight': 1 })]]) {
    let one = act(base(), ...steps);
    let two = act(
      one,
      step('mind.goals', ['a'], {
        'food-rate': 0,
        'rest-rate': 0,
        'company-rate': 0,
        'fun-rate': 0,
      }),
    );
    for (let i = 0; i < 90; i++) {
      one = advance(one);
      two = advance(two);
      expect(two.units[0].position).toEqual(one.units[0].position);
    }
  }
});

it('applies the cost of a bunk for its configured duration', () => {
  const rest = step('field.prop', [], { ...near.params, prop: 1, 'use-seconds': 0.5 });
  const start = advance(act(primed({ rest: 90 }), rest));
  const end = run(start, 30);
  expect(end.units[0].errand).toBeNull();
  expect(mindOf(end.units[0]).levels.rest - mindOf(start.units[0]).levels.rest).toBeCloseTo(-5);
  expect(mindOf(end.units[0]).levels.company - mindOf(start.units[0]).levels.company).toBeCloseTo(
    3,
  );
});

const changes: CompositionStep['params'][] = [
  { shape: 2 },
  { prop: 1 },
  { x: 22 },
  { y: 22 },
  { places: 2 },
  { 'use-seconds': 2 },
  { 'use-seconds': 1.0000004 },
  { 'use-seconds': 4295.967296 },
];
it.each(changes)('parts on the prop step alone %o', (change) => {
  const before = { ...near, at: 3 };
  const after = { ...before, params: { ...before.params, ...change } };
  const trial = runTrial({
    id: 'prop',
    start: startRun(base().definition, [after]),
    branchA: { label: 'a', steps: [before] },
    branchB: { label: 'b', steps: [after] },
    frames: 6,
    sampleEvery: 1,
    focus: [],
  }).trial;
  expect(trial.firstDivergenceFrame).toBe(before.at);
  const edited = (prop: CompositionStep) => frameOf(act(base(), prop));
  expect(hashFrame(edited(before))).not.toBe(hashFrame(edited(after)));
});

it.each(['prop', 'stage'])('hashes the errand %s independently', (field) => {
  const frame = frameOf(advance(act(primed(), fire)));
  const unit = frame.units[0];
  const errand = unit.errand;
  assert.isNotNull(errand);
  expect(stageOf(errand)).toBe('going');
  const changed =
    field === 'prop'
      ? { ...errand, prop: { ...errand.prop, shape: 2 } }
      : { ...errand, arrived: 1 };
  expect(hashFrame(frame)).not.toBe(hashFrame({ ...frame, units: [{ ...unit, errand: changed }] }));
});
