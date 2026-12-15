import { type Course, type Setup, startOf, stepsOf } from './course';
import { touchingPairs } from './queries';
import { advanceRun, applyDueSteps, startRun } from './run';
import { frameOf, frameSeconds } from './simulation';
import type { SceneFrame, SimulationState, StepRefusal, UnitActivity, UnitId, Vec2 } from './types';
import { midpoint } from './vectors';

export interface FigurePart {
  readonly key: string;
  readonly amount: number;
  readonly cost: number;
}

export interface AttemptResult {
  readonly seed: number;
  readonly tick: number;
  readonly figure: number | null;
  readonly parts: readonly FigurePart[];
  readonly counts: Readonly<Record<UnitActivity, number>>;
  readonly runners: readonly { id: UnitId; touches: number; activity: UnitActivity }[];
  readonly refusal: StepRefusal | null;
}

interface Moment {
  readonly course: Course;
  readonly state: SimulationState;
  readonly frame: () => SceneFrame;
  readonly touches: number;
  readonly down: number;
}

interface CourseGoal {
  readonly outcome: (moment: Moment) => 'success' | 'failure' | null;
  readonly parts: (moment: Moment) => readonly FigurePart[];
}

export type Goals = Readonly<Record<string, CourseGoal>>;

export const goals: Goals = {
  reach: {
    outcome({ course, state, frame, down }) {
      if (down === course.runners.length) return 'failure';
      if (state.objective?.arrivedAt == null) return null;
      // The stopwatch leaves out blocked pieces and the followers of a fixed leader.
      const there = frame().units.every(
        ({ id, activity }) =>
          !course.runners.includes(id) ||
          activity === 'down' ||
          activity === 'formed' ||
          activity === 'arrived',
      );
      return there ? 'success' : null;
    },
    parts: ({ course, state, touches, down }) => [
      { key: 'seconds', amount: state.tick * frameSeconds, cost: 1 },
      { key: 'touches', amount: touches, cost: course.touch },
      { key: 'down', amount: down, cost: course.down },
    ],
  },
};

export interface AttemptObserver {
  readonly sample: (state: SimulationState, frame: () => SceneFrame) => void;
  readonly touch?: (point: Vec2) => void;
}

function contacts(course: Course, observer?: AttemptObserver) {
  const counts = new Map(course.runners.map((id) => [id, 0]));
  let previous = new Set<number>();
  let touches = 0;
  const index = new Map(course.scene.units.map(({ id }, i) => [id, i]));

  function count({ units }: SimulationState) {
    const current = new Set<number>();
    for (const [a, b] of touchingPairs(units)) {
      if (!counts.has(a.id) && !counts.has(b.id)) continue;
      const pair = (index.get(a.id) ?? 0) * units.length + (index.get(b.id) ?? 0);
      current.add(pair);
      if (previous.has(pair)) continue;
      touches++;
      observer?.touch?.(midpoint(a.position, b.position));
      for (const { id } of [a, b]) if (counts.has(id)) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    previous = current;
    return touches;
  }
  return { counts, count };
}

function finish(
  moment: Moment,
  goal: CourseGoal,
  success: boolean,
  refusal: StepRefusal | null,
  touches: ReadonlyMap<UnitId, number>,
): AttemptResult {
  const counts = { idle: 0, moving: 0, stalled: 0, blocked: 0, arrived: 0, formed: 0, down: 0 };
  const runners = moment
    .frame()
    .units.filter((unit) => touches.has(unit.id))
    .map(({ id, activity }) => {
      counts[activity]++;
      return { id, activity, touches: touches.get(id) ?? 0 };
    });
  const parts = goal.parts(moment);
  return {
    seed: moment.state.definition.seed,
    tick: moment.state.tick,
    figure: success && !refusal ? parts.reduce((sum, p) => sum + p.amount * p.cost, 0) : null,
    parts,
    runners,
    counts,
    refusal,
  };
}

/** A result-only run need not construct the painter's routes and rays every tick. */
export function runAttempt(
  course: Course,
  cards: Setup,
  seed: number,
  table: Goals = goals,
  observer?: AttemptObserver,
): AttemptResult {
  const goal = table[course.goal];
  const pairs = contacts(course, observer);
  const ids = new Set(course.runners);
  let run = applyDueSteps(startRun(startOf(course, seed), stepsOf(course, cards)));
  for (;;) {
    const state = run.simulation;
    let drawing: SceneFrame | undefined;
    const frame = () => (drawing ??= frameOf(state));
    observer?.sample(state, frame);
    const down = state.units.reduce((sum, u) => sum + Number(u.down && ids.has(u.id)), 0);
    const moment = { course, state, frame, touches: pairs.count(state), down };
    const outcome = goal.outcome(moment);
    if (outcome || run.refusal || state.tick >= course.limit)
      return finish(moment, goal, outcome === 'success', run.refusal, pairs.counts);
    run = applyDueSteps(advanceRun(run, 1));
  }
}

export function judgmentOf(results: readonly AttemptResult[]) {
  const covered = results.length;
  const failed = results.filter((r) => r.figure === null).map((r) => r.seed);
  const mean = (value: (r: AttemptResult) => number) =>
    results.reduce((n, r) => n + value(r), 0) / covered;
  const parts = (results[0]?.parts ?? []).map((part, i) => ({
    ...part,
    amount: mean((r) => r.parts[i].amount),
  }));
  return {
    covered,
    failed,
    parts,
    figure: covered && !failed.length ? mean((r) => r.figure ?? 0) : null,
  };
}

export function judgeSetup(course: Course, cards: Setup, table: Goals = goals) {
  const attempts = course.seeds.map((seed) => runAttempt(course, cards, seed, table));
  return { ...judgmentOf(attempts), attempts };
}
