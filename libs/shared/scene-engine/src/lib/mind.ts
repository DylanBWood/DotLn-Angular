import { placeOf } from './formation';
import { clearMove, hasShapes } from './geometry';
import {
  destinationOf,
  isBlocked,
  isDriven,
  leads,
  objectiveDrivers,
  planUnit,
  remainingLength,
} from './path-following';
import { uses } from './props';
import { nextRandom } from './random';
import type {
  CompositionStep,
  Errand,
  Levels,
  Mind,
  Need,
  Prop,
  SimulationState,
  UnitState,
} from './types';
import { distance, dot, subtract, zero } from './vectors';

export const needs: readonly Need[] = ['food', 'rest', 'company', 'fun'];
export const defaultRates: Levels = { food: 4, rest: 2, company: 3, fun: 2.5 };
export const defaultPress = 50;
export const mindParams = [
  ...needs.map((need) => need + '-rate'),
  'press-level',
  'utility-power',
  'time-weight',
];

function levels(read: (need: Need) => number): Levels {
  return { food: read('food'), rest: read('rest'), company: read('company'), fun: read('fun') };
}

function startMind(seed: number, press: number): Mind {
  let stream = seed;
  const initial = levels(() => {
    const draw = nextRandom(stream);
    stream = draw.seed;
    return draw.value * press;
  });
  return {
    levels: initial,
    rates: defaultRates,
    press,
    rule: 'simple',
    power: 2,
    timeWeight: 1,
    retryAt: 0,
  };
}

export function applyMind(state: SimulationState, step: CompositionStep): SimulationState {
  const { params, selection, kind } = step;
  const press = kind === 'mind.goals' ? (params['press-level'] ?? defaultPress) : defaultPress;
  return {
    ...state,
    units: state.units.map((unit) => {
      if (unit.down || !selection.includes(unit.id)) return unit;
      const current = unit.mind ?? startMind(unit.mindSeed, press);
      const mind: Mind =
        kind === 'mind.goals'
          ? {
              ...current,
              press,
              rates: levels((need) => params[need + '-rate'] ?? defaultRates[need]),
            }
          : {
              ...current,
              rule:
                'time-weight' in params
                  ? 'timing'
                  : 'utility-power' in params
                    ? 'utility'
                    : 'simple',
              power: params['utility-power'] ?? 2,
              timeWeight: params['time-weight'] ?? 1,
            };
      const given = { ...unit, mind };
      return !unit.mind && !unit.behaviour.path && !unit.errand
        ? planUnit(given, state, false)
        : given;
    }),
  };
}

export const discontentment = (values: Levels, power = 2) =>
  needs.reduce((total, need) => total + (values[need] / 100) ** power, 0);

export const hasWork = (unit: UnitState) => {
  const { mind } = unit;
  return (
    !unit.down &&
    mind !== null &&
    (unit.errand !== null || needs.some((n) => mind.levels[n] < 100 && mind.rates[n] > 0))
  );
};

export const stallThreshold = 30;
export const crowdReach = (
  unit: UnitState,
  crowd: number,
  radius = unit.behaviour.tuning.targetRadius,
) => radius + 0.8 * unit.behaviour.tuning.separationThreshold * Math.sqrt(crowd);

export function stageOf(errand: Errand) {
  if (errand.ended !== null) return 'returning';
  if (errand.began !== null) return 'using';
  return errand.arrived !== null ? 'waiting' : 'going';
}

type Customer = { readonly id: string; readonly errand: Errand | null };

const atProp = (unit: Customer, prop: Prop) =>
  unit.errand?.prop.shape === prop.shape && unit.errand.ended === null;

// A stable sort gives roster order on an arrival tie. The text layer reads this same line.
export function lineAt(units: readonly Customer[], prop: Prop) {
  const bound = units.filter((unit) => atProp(unit, prop));
  const using = bound.filter((unit) => unit.errand?.began != null);
  const waiting = bound
    .filter((unit) => unit.errand?.arrived != null && unit.errand.began === null)
    .sort((a, b) => (a.errand?.arrived ?? 0) - (b.errand?.arrived ?? 0));
  return { bound, using, waiting };
}

function turnsAhead(state: SimulationState, unit: UnitState, prop: Prop) {
  const { bound, using, waiting } = lineAt(state.units, prop);
  const place = waiting.findIndex((other) => other.id === unit.id);
  const ahead =
    place >= 0 ? using.length + place : bound.filter((other) => other.id !== unit.id).length;
  return Math.floor(ahead / prop.places);
}

function withinReach(unit: UnitState, state: SimulationState, heldUp: boolean) {
  const { errand } = unit;
  const target = destinationOf(unit, state);
  if (!errand || !target) return false;
  const outward = errand.ended === null;
  const count = outward
    ? state.units.filter((other) => atProp(other, errand.prop)).length
    : objectiveDrivers(state).length;
  const reach = crowdReach(
    unit,
    count,
    outward ? uses[errand.prop.kind].reach : unit.behaviour.tuning.targetRadius,
  );
  const gap = distance(unit.position, target);
  return (
    (gap <= reach || (heldUp && gap <= 2 * reach)) &&
    clearMove(state.geometry, unit.position, target, unit.radius)
  );
}

export function atDestination(unit: UnitState, state: SimulationState) {
  return withinReach(unit, state, unit.stallFrames >= stallThreshold);
}

// Stop behind a customer in the same line. The ordinary stall clock then decides
// whether this is close enough to join it. Walls and distant queues never qualify.
export function behindQueue(unit: UnitState, state: SimulationState) {
  const { errand } = unit;
  if (!errand || errand.arrived !== null) return false;
  const forward = subtract(errand.prop.position, unit.position);
  return (
    state.units.some(
      (other) =>
        other.errand?.prop === errand.prop &&
        other.errand.arrived !== null &&
        other.errand.ended === null &&
        distance(other.position, unit.position) <=
          Math.max(unit.behaviour.tuning.separationThreshold, unit.radius + other.radius) &&
        dot(forward, subtract(other.position, unit.position)) > 0,
    ) && withinReach(unit, state, true)
  );
}

const limited = (level: number) => Math.max(0, Math.min(100, level));
function changeOf(prop: Prop, need: Need) {
  const use = uses[prop.kind];
  if (need === use.need) return -use.relief;
  return use.cost?.need === need ? use.cost.rate : 0;
}

interface Choice {
  readonly unit: UnitState;
  readonly score: number;
  readonly relief: number;
  readonly turns: number;
  readonly walk: number;
  readonly shape: number;
}

function score(mind: Mind, prop: Prop, walkTime: number, turns: number) {
  const use = uses[prop.kind];
  if (mind.rule === 'simple') return -mind.levels[use.need];
  const weight = mind.rule === 'timing' ? mind.timeWeight : 0;
  const delay = weight ? weight * (walkTime + turns * prop.useSeconds) : 0;
  const projected = levels((need) => {
    const rate = mind.rates[need];
    // A long queue cannot carry hunger past the ceiling into the meal.
    const beforeUse = limited(mind.levels[need] + delay * rate);
    return limited(beforeUse + (changeOf(prop, need) + weight * rate) * prop.useSeconds);
  });
  return discontentment(projected, mind.power);
}

const byPreference = (a: Choice, b: Choice) =>
  a.score - b.score ||
  b.relief - a.relief ||
  a.turns - b.turns ||
  a.walk - b.walk ||
  a.shape - b.shape;

function choose(unit: UnitState, mind: Mind, state: SimulationState) {
  const choices: Choice[] = [];
  let actionable = false;
  for (const prop of state.props) {
    const use = uses[prop.kind];
    const level = mind.levels[use.need];
    if (level <= 0 || mind.rates[use.need] >= use.relief) continue;
    const pressing = level >= mind.press;
    if (!pressing && mind.rule === 'simple') continue;
    const errand: Errand = {
      prop,
      need: use.need,
      rule: mind.rule,
      started: state.tick + 1,
      arrived: null,
      began: null,
      ended: null,
    };
    const candidate =
      unit.errand?.prop === prop
        ? unit
        : planUnit({ ...unit, errand, stallFrames: 0 }, state, true);
    if (isBlocked(candidate)) continue;
    actionable ||= pressing;
    // Waiting costs no more travel time. Distance still breaks a tie between free places.
    const arrived = candidate.errand?.arrived != null;
    const route = !arrived && hasShapes(state.geometry) ? remainingLength(candidate) : null;
    const walk = route ?? distance(unit.position, prop.position);
    const walkTime = arrived ? 0 : walk / unit.maxSpeed;
    const turns = turnsAhead(state, unit, prop);
    choices.push({
      unit: candidate,
      shape: prop.shape,
      turns,
      walk,
      score: score(mind, prop, walkTime, turns),
      relief: mind.rule === 'simple' ? Math.min(level, use.relief * prop.useSeconds) : 0,
    });
  }
  // A reachable pressing need opens the choice. Utility may find greater
  // relief elsewhere, including just below the threshold.
  return actionable ? choices.sort(byPreference)[0]?.unit : undefined;
}

function endErrand(unit: UnitState, state: SimulationState) {
  const released = { ...unit, errand: null, stallFrames: 0 };
  return unit.down ? { ...released, route: null } : planUnit(released, state, true);
}

const formed = (unit: UnitState, state: SimulationState) =>
  leads(unit, state) || placeOf(state.formations, unit.id) !== null;

function interrupted(unit: UnitState, state: SimulationState, called: boolean) {
  const { errand } = unit;
  if (!errand) return false;
  if (unit.down || isBlocked(unit) || formed(unit, state) || called) return true;
  return errand.ended === null && !state.props.includes(errand.prop);
}

/** An edit wakes a failed search. A prop edit also reopens outstanding reservations. */
export function afterStep(
  state: SimulationState,
  step: CompositionStep,
  propsChanged: boolean,
): SimulationState {
  if (!state.units.some((unit) => unit.mind)) return state;
  const steering =
    step.kind === 'objective.set' ||
    step.kind.startsWith('steer.') ||
    step.kind.startsWith('path.');
  return {
    ...state,
    reconsider: state.reconsider || propsChanged,
    units: state.units.map((unit) => {
      if (!unit.mind) return unit;
      const called =
        steering &&
        state.objective?.arrivedAt === null &&
        isDriven(unit, state) &&
        (step.kind === 'objective.set' || step.selection.includes(unit.id));
      const awake = unit.mind.retryAt ? { ...unit, mind: { ...unit.mind, retryAt: 0 } } : unit;
      if (interrupted(awake, state, called)) return endErrand(awake, state);
      if (steering && !awake.errand && !awake.behaviour.path && step.selection.includes(unit.id))
        return planUnit(awake, state, false);
      return awake;
    }),
  };
}

function tickNeeds(previous: UnitState, state: SimulationState, seconds: number): UnitState {
  const unit = interrupted(previous, state, false) ? endErrand(previous, state) : previous;
  const { mind, errand } = unit;
  if (!mind || unit.down) return unit;
  const using = errand && stageOf(errand) === 'using';
  const values = levels((n) =>
    limited(mind.levels[n] + seconds * (mind.rates[n] + (using ? changeOf(errand.prop, n) : 0))),
  );
  // A new pressing need changes the set of usable props, even while a search is cooling down.
  const crossed =
    mind.retryAt > state.tick &&
    needs.some((n) => mind.levels[n] < mind.press && values[n] >= mind.press);
  const next = { ...unit, mind: { ...mind, levels: values, retryAt: crossed ? 0 : mind.retryAt } };
  // Divide whole ticks by the clock rate. Multiplying by its rounded reciprocal
  // can make an exact boundary such as 222 ticks read just short of 3.7 seconds.
  const ticksPerSecond = 1 / seconds;
  if (
    !using ||
    errand.began === null ||
    (state.tick + 1 - errand.began) / ticksPerSecond < errand.prop.useSeconds
  )
    return next;
  if (!state.objective || !isDriven(unit, state)) return endErrand(next, state);
  const back = planUnit(
    { ...next, stallFrames: 0, errand: { ...errand, ended: state.tick + 1 } },
    state,
    true,
  );
  return isBlocked(back) ? endErrand(back, state) : back;
}

function decide(unit: UnitState, state: SimulationState, seconds: number) {
  const { mind, errand } = unit;
  if (!mind || unit.down || formed(unit, state)) return unit;
  if (errand) {
    if (errand.ended !== null) return atDestination(unit, state) ? endErrand(unit, state) : unit;
    if (!state.reconsider || errand.began !== null) return unit;
  } else {
    if (state.objective?.arrivedAt === null && isDriven(unit, state) && !isBlocked(unit))
      return unit;
    if (state.tick < mind.retryAt || !needs.some((n) => mind.levels[n] >= mind.press)) return unit;
  }
  const chosen = choose(unit, mind, state);
  if (chosen) return chosen;
  if (errand) return unit;
  return { ...unit, mind: { ...mind, retryAt: state.tick + Math.round(1 / seconds) } };
}

function arriveAtProp(unit: UnitState, state: SimulationState) {
  const { errand } = unit;
  if (!errand || errand.arrived !== null || !atDestination(unit, state)) return unit;
  return {
    ...unit,
    velocity: zero,
    stallFrames: 0,
    errand: { ...errand, arrived: state.tick + 1 },
  };
}

function startUses(units: UnitState[], state: SimulationState) {
  for (const prop of state.props) {
    const { using, waiting } = lineAt(units, prop);
    for (const next of waiting.slice(0, prop.places - using.length)) {
      const index = units.findIndex((unit) => unit.id === next.id);
      const { errand } = units[index];
      if (errand) units[index] = { ...units[index], errand: { ...errand, began: state.tick + 1 } };
    }
  }
}

export function advanceMinds(state: SimulationState, seconds: number): SimulationState {
  if (!state.units.some((unit) => unit.mind)) return state;
  const units = state.units.map((unit) => tickNeeds(unit, state, seconds));
  const current = { ...state, units };
  // Each chooser sees earlier choices, but no movement or new arrivals from this tick.
  for (const [index, unit] of units.entries()) {
    if (state.units[index].errand && !unit.errand) continue;
    units[index] = decide(unit, current, seconds);
  }
  const arrived = units.map((unit) => arriveAtProp(unit, current));
  startUses(arrived, current);
  return { ...current, units: arrived, reconsider: false };
}
