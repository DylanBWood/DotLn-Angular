import { nextRandom } from './random';
import type { LauncherSettings } from './types';

export const defaultHealth = 100;

/** Choose the amount once, so later edits to a piece cannot change a shot already on the field. */
export function drawDamage(settings: LauncherSettings, seed: number) {
  if (settings.damage === 0 && settings.critChance === 0)
    return { seed, damage: 0, critical: false };
  const draw = nextRandom(seed);
  const critical = draw.value * 100 < settings.critChance;
  return {
    seed: draw.seed,
    damage: settings.damage * (critical ? settings.critMultiplier : 1),
    critical,
  };
}

export const healthAfterHit = (health: number, damage: number) => Math.max(0, health - damage);
