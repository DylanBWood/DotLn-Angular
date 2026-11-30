import { createTestScene, createTestStep, createTestUnit } from '../../testing/src';
import { patternSlots } from './formation';
import { applyStep } from './interpreter';
import { measure } from './metrics';
import { advance, createSimulation, frameOf } from './simulation';
import { runBranch } from './trial';
import type { BulletState, CompositionStep } from './types';

const pieces = ['one', 'two', 'three', 'four', 'five'].map((id, index) =>
  createTestUnit(id, { position: { x: 10 + index * 8, y: 20 } }),
);
const board = createTestScene(pieces, { seed: 905 });
const fire = (params: CompositionStep['params']) =>
  createTestStep('combat.fire', ['one'], { target: 2, rate: 10, 'bullet-speed': 120, ...params });
const stop = createTestStep('combat.fire', ['one'], { target: 0 }, 1);

it.each([
  [{ damage: 10, 'crit-chance': 0, 'crit-multiplier': 2 }, 90, false],
  [{ damage: 10, 'crit-chance': 100, 'crit-multiplier': 2 }, 80, true],
  [{ damage: 0, 'crit-chance': 100, 'crit-multiplier': 2 }, 100, true],
  [{}, 100, false],
])('takes the fired amount from the marked piece', (params, health, critical) => {
  const last = runBranch(board, [fire(params), stop], 30).at(-1);
  assert.isDefined(last);
  expect(last.units[1]).toMatchObject({ health, maxHealth: 100, hits: 1 });
  expect(last.events).toEqual([
    expect.objectContaining({ kind: 'hit', amount: 100 - health, critical }),
  ]);
});

it('replays the same mix of critical and ordinary hits at the same ticks from one seed', () => {
  const steps = [fire({ damage: 1, 'crit-chance': 45, 'crit-multiplier': 2 })];
  const hits = () =>
    runBranch(board, steps, 130).flatMap((state) =>
      state.events.filter((event) => event.kind === 'hit' && event.tick === state.tick),
    );
  const unseeded = vi.spyOn(Math, 'random').mockReturnValue(0.1);
  const first = hits();
  unseeded.mockReturnValue(0.9);
  expect(first.some((event) => event.kind === 'hit' && event.critical)).toBe(true);
  expect(first.some((event) => event.kind === 'hit' && !event.critical)).toBe(true);
  expect(hits()).toEqual(first);
  unseeded.mockRestore();
});

const contact = (owner: string, index: number): BulletState => ({
  owner,
  position: pieces[index].position,
  velocity: { x: 1, y: 0 },
  rangeLeft: 1,
  radius: 0.2,
  drag: 0,
  knockoutHits: 0,
  framesLeft: null,
  damage: 200,
  critical: false,
});

it('takes a piece to zero and reseats its two-level formation', () => {
  const start = applyStep(
    createSimulation(board),
    createTestStep('formation.twoLevel', ['two', 'three', 'four'], {
      pattern: 1,
      'slot-spacing': 3,
    }),
  ).state;
  const next = advance({ ...start, bullets: [contact('one', 1)] });
  expect(frameOf(next).units[1]).toMatchObject({ activity: 'down', health: 0 });
  expect(next.formations[0].slots).toEqual(patternSlots('line', 2, 3));
  expect(next.formations[0].assignment.map(({ unitId }) => unitId).sort()).toEqual([
    'four',
    'three',
  ]);
  expect(next.events.map(({ kind }) => kind)).toEqual(['hit', 'down']);
});

it('counts each selected or credited down piece once and excludes another shooter’s mark', () => {
  const next = advance({
    ...createSimulation(board),
    bullets: [contact('one', 1), contact('one', 2), contact('four', 4)],
  });
  expect(measure(next, ['one', 'two']).downUnits).toBe(2);
  expect(measure(next).downUnits).toBe(3);
});
