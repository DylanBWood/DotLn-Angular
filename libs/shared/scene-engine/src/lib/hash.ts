import { stageOf } from './mind';
import { propKinds } from './props';
import type { SceneFrame } from './types';

const fnvPrime = 16777619;
const offsets = [2166136261, 84696351] as const;
// A millionth of a field unit is far below anything visible.
const precision = 1e6;

const mix = (hash: number, value: number) => Math.imul(hash ^ value, fnvPrime) >>> 0;

const hex = (hash: number) => hash.toString(16).padStart(8, '0');

/** A fingerprint of everything that moves in a frame. Equal hashes mean equal frames. */
export function hashFrame(frame: SceneFrame): string {
  const values = [...frame.units, ...frame.bullets].flatMap(({ position, velocity }) => [
    position.x,
    position.y,
    velocity.x,
    velocity.y,
  ]);
  for (const [index, unit] of frame.units.entries()) {
    if (unit.needs)
      values.push(index + 1, unit.needs.food, unit.needs.rest, unit.needs.company, unit.needs.fun);
    if (unit.errand)
      values.push(
        unit.errand.prop.shape,
        ['going', 'waiting', 'using', 'returning'].indexOf(stageOf(unit.errand)),
      );
    if (unit.health < unit.maxHealth) values.push(index + 1, unit.health);
  }
  const hashes = offsets.map((offset) =>
    values.reduce((hash, value) => mix(hash, Math.round(value * precision) | 0), offset),
  );
  // A fraction of a tick can change when service ends. Keep each word
  // in its own accumulator so one half cannot cancel a change in the other.
  if (frame.props.length) {
    const words = new DataView(new ArrayBuffer(8));
    for (const prop of frame.props) {
      for (const value of [
        prop.shape,
        propKinds.indexOf(prop.kind),
        prop.position.x,
        prop.position.y,
        prop.places,
        prop.useSeconds,
      ]) {
        words.setFloat64(0, value);
        hashes[0] = mix(hashes[0], words.getUint32(0));
        hashes[1] = mix(hashes[1], words.getUint32(4));
      }
    }
  }
  return hashes.map(hex).join('');
}

/** The first frame number at which two branches differ, or null when they never do. */
export function firstDivergence(a: readonly SceneFrame[], b: readonly SceneFrame[]): number | null {
  const frames = Math.min(a.length, b.length);
  for (let index = 0; index < frames; index += 1) {
    if (hashFrame(a[index]) !== hashFrame(b[index])) return a[index].frameNo;
  }
  return null;
}
