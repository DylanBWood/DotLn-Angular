import type { BulletState, SceneEvent, UnitState, Vec2 } from './types';

/** Display history in ticks. Neither rest detection nor frame hashing reads this window. */
export const eventWindow = 180;

export function recentEvents(events: readonly SceneEvent[], tick: number): readonly SceneEvent[] {
  if (!events.length || tick - events[0].tick < eventWindow) return events;
  return events.filter((event) => tick - event.tick < eventWindow);
}

export function contactEvents(
  tick: number,
  unit: UnitState,
  position: Vec2,
  shot: BulletState,
): SceneEvent[] {
  const contact = { tick, unitId: unit.id, position };
  const hit: SceneEvent = { ...contact, kind: 'hit', amount: shot.damage, critical: shot.critical };
  return unit.down ? [hit, { ...contact, kind: 'down' }] : [hit];
}
