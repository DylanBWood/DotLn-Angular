import {
  createScatteredUnits,
  createTestScene,
  createTestStep,
  createTestUnit,
} from '../../testing/src';
import { type AttemptResult, type Goals, judgeSetup, judgmentOf, runAttempt } from './attempt';
import type { Card, Course, Setup } from './course';
import { hashFrame } from './hash';
import { nextRandom } from './random';
import { frameSeconds } from './simulation';
import type { CompositionStep, SceneFrame, Unit } from './types';

const card = (kind: string, params: Card['params'], at = 0): Card => ({
  toolId: kind,
  kind,
  params,
  at,
});
const route = card('path.find', { heuristic: 3 });
const arrive = card('steer.blend', { 'arrive-weight': 1 });
const house = [
  route,
  arrive,
  card('steer.blend', { 'separation-weight': 1 }),
  card('steer.blend', { 'avoidance-weight': 2 }),
];
const column = card('formation.twoLevel', { pattern: 2 });
const point = (x: number) => createTestStep('objective.set', [], { x, y: 40 });

function field(units: readonly Unit[], steps: CompositionStep[] = [point(90)]): Course {
  return {
    id: 'test',
    goal: 'reach',
    scene: createTestScene(units),
    runners: units.map((u) => u.id),
    steps,
    seeds: [1, 2, 3, 4, 5],
    scatter: 0,
    limit: 3000,
    touch: 2,
    down: 5,
    house: { cards: house, figure: null },
    marks: [],
    hand: [],
  };
}

const crowd = createScatteredUnits(20).map((unit, i) => ({
  ...unit,
  maxSpeed: 16,
  maxAcceleration: 40,
  position: { x: 8 + (i % 4) * 4, y: 30 + Math.floor(i / 4) * 4 },
}));
const narrow = {
  ...field(crowd, [
    point(98),
    ...[
      [0, 38.5],
      [41.5, 80],
    ].map(([y1, y2], i) =>
      createTestStep('field.wall', [], { shape: i + 1, x1: 72, x2: 72, y1, y2, thickness: 1 }),
    ),
  ]),
  scatter: 1,
};
const solo = createTestUnit('a', { position: { x: 10, y: 40 } });
const other = createTestUnit('b', { position: { x: 30, y: 40 } });

it('two pieces sent through each other cost one touch plus elapsed seconds', () => {
  const course = { ...field([solo, { ...other, velocity: { x: -10, y: 0 } }]), runners: ['a'] };
  let contacts = 0;
  const r = runAttempt(course, [arrive], 1, undefined, {
    sample: (_, frame) => {
      contacts += frame().collisions.length;
    },
  });
  expect(contacts).toBeGreaterThan(1);
  expect(r.parts[1]).toEqual({ key: 'touches', amount: 1, cost: 2 });
  expect(r.figure).toBe(r.tick * frameSeconds + 2);
  expect(r.runners[0].touches).toBe(1);
});

it('charges a late card from tick zero even when the stopwatch restarts', () => {
  let start = 0;
  const r = runAttempt(
    field([solo]),
    [arrive, route].map((c) => ({ ...c, at: 300 })),
    1,
    undefined,
    {
      sample: (state) => {
        start = state.objective?.startedAt ?? 0;
      },
    },
  );
  expect(start).toBe(300);
  expect(r.figure).toBeCloseTo((r.tick - start) * frameSeconds + 5);
  expect(r.parts[0].amount).toBe(r.tick * frameSeconds);
  expect(runAttempt(field([solo]), [arrive, { ...column, at: 2500 }], 1)).toEqual(
    runAttempt(field([solo]), [arrive], 1),
  );
});

it('does not mistake a stopped stopwatch for a finish with runners blocked short of a door', () => {
  let stopped: number | null = null;
  const r = runAttempt(narrow, [...house, column, { ...route, at: 480 }], 1, undefined, {
    sample: (state) => {
      stopped = state.objective?.arrivedAt ?? null;
    },
  });
  expect(stopped).not.toBeNull();
  expect(r.tick).toBe(narrow.limit);
  expect(r.figure).toBeNull();
  expect(r.counts.blocked).toBeGreaterThan(0);
  expect(Object.values(r.counts).reduce((sum, n) => sum + n)).toBe(20);
});

it('waits past the stopwatch for the last fixed follower to be formed', () => {
  const course = field(createScatteredUnits(12), [point(60)]);
  let stopped = 0;
  let first = Infinity;
  const r = runAttempt(
    course,
    [...house, card('formation.fixed', { 'slot-spacing': 2 })],
    1,
    undefined,
    {
      sample(state, frame) {
        stopped = state.objective?.arrivedAt ?? 0;
        if (
          stopped &&
          frame().units.every((u) => u.activity === 'arrived' || u.activity === 'formed')
        )
          first = Math.min(first, state.tick);
      },
    },
  );
  expect(stopped).toBeGreaterThan(0);
  expect(first).toBeGreaterThan(stopped);
  expect(r.tick).toBe(first);
  expect(r.parts[0].amount).toBe(first * frameSeconds);
  expect(r.figure).not.toBeNull();
});

it('charges for a down runner, stops on losing the last and never waits for a retired piece', () => {
  const hazard = createTestUnit('station', { position: { x: 10, y: 35 } });
  const course = field(
    [solo, other, hazard],
    [
      point(90),
      createTestStep('combat.fire', ['station'], {
        target: 1,
        damage: 100,
        'bullet-speed': 100,
        rate: 1,
        range: 8,
      }),
    ],
  );
  const r = runAttempt({ ...course, runners: ['a', 'b'] }, [arrive], 1);
  expect(r.counts.down).toBe(1);
  expect(r.counts.arrived).toBe(1);
  expect(r.figure).toBe(r.tick * frameSeconds + 5);
  const lost = runAttempt({ ...course, runners: ['a'] }, [arrive], 1);
  expect(lost.counts.down).toBe(1);
  expect(lost.tick).toBeLessThan(r.tick);
  expect(lost.figure).toBeNull();
});

it('one seed without a figure leaves the setup without one and names the seed', () => {
  const judged = judgeSetup({ ...field([solo]), scatter: 1 }, [arrive]);
  const mean = judged.attempts.reduce((sum, r) => sum + (r.figure ?? 0), 0) / 5;
  expect(judged.figure).toBe(mean);
  const oneBad = judgmentOf(
    judged.attempts.map((r) => (r.seed === 3 ? { ...r, figure: null } : r)),
  );
  expect(oneBad).toMatchObject({ covered: 5, failed: [3], figure: null });
});

it('runs and judges another goal from its own end rule and part', () => {
  const table: Goals = {
    watch: {
      outcome: ({ course, state }) => (state.tick === course.limit ? 'success' : null),
      parts: ({ state }) => [{ key: 'watch', amount: state.tick, cost: 3 }],
    },
  };
  const course = { ...field([solo]), goal: 'watch', limit: 12 };
  const judgment = judgeSetup(course, [], table);
  expect(judgment.figure).toBe(36);
  expect(judgment.attempts[0]).toMatchObject({
    tick: 12,
    parts: [{ key: 'watch', amount: 12, cost: 3 }],
  });
});

it('repeats the result and every sixtieth frame, leaving the column at tick 360', () => {
  const record = () => {
    const hashes: string[] = [];
    const samples = new Map<number, SceneFrame>();
    const result = runAttempt(narrow, [...house, column, { ...route, at: 360 }], 1, undefined, {
      sample({ tick }, frame) {
        if (tick % 60 === 0) hashes.push(hashFrame(frame()));
        if (tick >= 359 && tick <= 361) samples.set(tick, frame());
      },
    });
    expect(samples.get(359)?.slots).toHaveLength(20);
    expect(samples.get(360)?.slots).toHaveLength(0);
    expect(samples.get(361)?.slots).toHaveLength(0);
    return { hashes, result };
  };
  expect(record()).toEqual(record());
});

it('applies a card due on the very last tick before sampling and deciding', () => {
  const at = narrow.limit;
  const late = { ...card('unavailable', {}), at };
  const result = runAttempt(narrow, [late], 1);
  expect(result).toMatchObject({ tick: at, figure: null, refusal: { kind: 'unavailable' } });
});

it('carries a refusal even alongside valid steps', () => {
  expect(runAttempt(field([solo]), [card('unavailable', {}), arrive], 1)).toMatchObject({
    figure: null,
    refusal: { kind: 'unavailable' },
  });
});

it('returns a result for forty seeded setups across the hand’s ranges', () => {
  const course = { ...narrow, limit: 600, hand: ['path.find', 'steer.blend'] };
  let seed = 18;
  const draw = (min: number, max: number) => {
    const next = nextRandom(seed);
    seed = next.seed;
    return min + next.value * (max - min);
  };
  const results: AttemptResult[] = [];
  for (let i = 0; i < 40; i++) {
    const cards: Setup = [
      card('path.find', { heuristic: Math.floor(draw(0, 4)) }),
      card('steer.blend', {
        'arrive-weight': draw(0, 5),
        'slow-radius': draw(1, 50),
        'target-radius': draw(0, 10),
        'time-to-target': draw(0.05, 2),
      }),
      card('steer.blend', {
        'separation-weight': draw(0, 5),
        threshold: draw(0.5, 10),
        falloff: draw(1, 2),
      }),
      card('steer.blend', { 'avoidance-weight': draw(0, 5) }),
    ];
    results.push(runAttempt(course, cards, seed));
  }
  expect(results).toHaveLength(40);
  expect(results.every((r) => r.tick === 600 && !r.refusal)).toBe(true);
}, 20000);
