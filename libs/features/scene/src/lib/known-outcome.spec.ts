import { createHash } from 'node:crypto';

import type { CompositionStep, SimulationState, SlotCosts } from '@dotln-angular/scene-engine';
import {
  assignSlots,
  firstDivergence,
  frameOf,
  hashFrame,
  lineAt,
  metricNames,
  runBranch,
  runTrial,
  startRun,
} from '@dotln-angular/scene-engine';

import campPin from '../testing/fixtures/camp-known-outcome.json';
import costTable from '../testing/fixtures/cost-table.json';
import gauntletPin from '../testing/fixtures/gauntlet-known-outcome.json';
import numbersPin from '../testing/fixtures/numbers-known-outcome.json';
import rangeOutcome from '../testing/fixtures/range-known-outcome.json';
import trialOutcome from '../testing/fixtures/trial-known-outcome.json';
import wallsOutcome from '../testing/fixtures/walls-known-outcome.json';
import { sceneDemos, sceneTwenty } from './providers/provide-scene-feature';

const branch = (steps: readonly unknown[]) => steps as readonly CompositionStep[];
const rounded = (value: number | null) => (value === null ? null : Math.round(value * 1e6) / 1e6);

// The engine's own spec reads these fixtures too, but they live in this feature, so `nx affected`
// reaches only this project when one of them changes. This is what holds them to the engine then.
describe.each([
  ['range-known-outcome.json', rangeOutcome],
  ['trial-known-outcome.json', trialOutcome],
  ['walls-known-outcome.json', wallsOutcome],
])('the committed %s against the engine', (_name, knownOutcome) => {
  const { frames, sampleEvery, focus, branchA, branchB, hashes, metrics, firstDivergenceFrame } =
    knownOutcome;
  const framesOf = (steps: readonly CompositionStep[]) =>
    runBranch(sceneTwenty, steps, frames).map(frameOf);

  it('reproduces the committed frame hashes', () => {
    const sampled = (steps: readonly CompositionStep[]) =>
      framesOf(steps)
        .filter((_, frame) => frame % sampleEvery === 0)
        .map(hashFrame);
    expect(sampled(branch(branchA))).toEqual(hashes.a);
    expect(sampled(branch(branchB))).toEqual(hashes.b);
  });

  it('parts on the committed frame', () => {
    expect(firstDivergence(framesOf(branch(branchA)), framesOf(branch(branchB)))).toBe(
      firstDivergenceFrame,
    );
  });

  it('reproduces the committed metric series', () => {
    const { trial } = runTrial({
      id: 'known-outcome',
      start: startRun(sceneTwenty, branch(branchB)),
      branchA: { label: 'before', steps: branch(branchA) },
      branchB: { label: 'after', steps: branch(branchB) },
      frames,
      sampleEvery,
      focus,
    });
    const committed: Readonly<Record<string, unknown>> = metrics;
    for (const name of metricNames) {
      const { a, b } = trial.metrics[name];
      expect({ a: a.map(rounded), b: b.map(rounded) }).toEqual(committed[name]);
    }
  });
});

function detoursAroundWindbreak(state: SimulationState) {
  const wall = state.geometry.walls.find((shape) => shape.from.x === shape.to.x);
  if (!wall) return false;
  // The direct segment crosses this vertical wall. Every crossing on the planned path goes round its end.
  const low = Math.min(wall.from.y, wall.to.y);
  const high = Math.max(wall.from.y, wall.to.y);
  const crossingY = (a: { x: number; y: number }, b: { x: number; y: number }) =>
    (a.x - wall.from.x) * (b.x - wall.from.x) < 0
      ? a.y + ((b.y - a.y) * (wall.from.x - a.x)) / (b.x - a.x)
      : null;
  return state.units.some(({ route, radius }) => {
    if (!route || route.waypoints.length < 3) return false;
    const path = route.waypoints;
    const direct = crossingY(path[0], path[path.length - 1]);
    const crossings = path
      .slice(1)
      .map((point, i) => crossingY(path[i], point))
      .filter((y) => y !== null);
    return (
      direct !== null &&
      direct >= low &&
      direct <= high &&
      crossings.length > 0 &&
      crossings.every(
        (y) => y <= low - radius - wall.thickness / 2 || y >= high + radius + wall.thickness / 2,
      )
    );
  });
}

function campVisits(states: readonly SimulationState[], stage: 'started' | 'arrived') {
  return states.flatMap(({ tick, units }) =>
    units.flatMap(({ id, errand }) => {
      if (!errand || errand[stage] !== tick) return [];
      if (stage === 'arrived') {
        if (errand.began !== null) return [];
        expect(lineAt(units, errand.prop).using).toHaveLength(errand.prop.places);
      }
      return [{ tick, unitId: id, shape: errand.prop.shape }];
    }),
  );
}

it.each([numbersPin, gauntletPin, campPin])(
  'replays the provider’s $sceneId demo from its bundled seed',
  (pin) => {
    const demo = sceneDemos.find(({ definition }) => definition.id === pin.sceneId);
    assert.isDefined(demo);
    expect(demo.composition.seed).toBe(pin.seed);
    expect(createHash('sha256').update(JSON.stringify(demo.composition.steps)).digest('hex')).toBe(
      pin.stepsSha256,
    );
    const states = runBranch(
      { ...demo.definition, seed: demo.composition.seed },
      demo.composition.steps,
      pin.frames,
    );
    expect(
      states
        .filter(({ tick }) => tick % pin.sampleEvery === 0)
        .map((state) => hashFrame(frameOf(state))),
    ).toEqual(pin.hashes);
    if (pin.firstRoute !== null)
      expect(states.find(detoursAroundWindbreak)?.tick).toBe(pin.firstRoute);
    if ('errands' in pin) {
      expect(campVisits(states, 'started')).toEqual(pin.errands);
      expect(campVisits(states, 'arrived')).toEqual(pin.waits);
      return;
    }
    const critical = states.flatMap((state) =>
      state.events
        .filter((hit) => hit.kind === 'hit' && hit.critical && hit.tick === state.tick)
        .map(({ tick, unitId }) => ({ tick, unitId })),
    );
    expect(critical).toEqual(pin.criticalHits);
    const downs = states.flatMap((state) =>
      state.events
        .filter((event) => event.kind === 'down' && event.tick === state.tick)
        .map(({ tick, unitId }) => ({ tick, unitId })),
    );
    expect(downs).toEqual(pin.downs);
    expect(
      states.find((state) =>
        state.impacts.some(
          (impact) =>
            impact.at === state.tick &&
            state.geometry.walls.some((wall) => wall.shape === impact.shape),
        ),
      )?.tick ?? null,
    ).toBe(pin.firstWallMark);
  },
);

describe('the committed cost table', () => {
  it('assigns slots as the hand-computed table does', () => {
    const { members, slotRoles, costs, handComputed } = costTable;
    expect(assignSlots(members, slotRoles, costs as SlotCosts)).toEqual(handComputed.assignment);
  });
});
