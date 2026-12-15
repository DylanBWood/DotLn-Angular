import type { Setup } from '@dotln-angular/scene-engine';

export interface Best {
  readonly cards: Setup;
  readonly figure: number | null;
}

export interface StoredCourse {
  readonly id: string;
  readonly deck: Setup;
  readonly best: Best | null;
}

export interface StoredCourses {
  readonly last: string | null;
  readonly ladder: readonly StoredCourse[];
  readonly rolls: readonly StoredCourse[];
}

const object = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

// Check the wire shape here. The feature has the hand and the loaded catalog
// needed to judge a card's kind, keys, step sizes and ranges.
function setup(v: unknown): v is Setup {
  return (
    Array.isArray(v) &&
    v.every(
      (card) =>
        object(card) &&
        typeof card['toolId'] === 'string' &&
        typeof card['kind'] === 'string' &&
        Number.isSafeInteger(card['at']) &&
        object(card['params']) &&
        Object.values(card['params']).every(Number.isFinite),
    )
  );
}

function records(v: unknown): v is StoredCourse[] {
  return (
    Array.isArray(v) &&
    v.every((item) => {
      if (!object(item) || typeof item['id'] !== 'string' || !setup(item['deck'])) return false;
      const best = item['best'];
      return (
        best === null ||
        (object(best) &&
          setup(best['cards']) &&
          (best['figure'] === null || Number.isFinite(best['figure'])))
      );
    }) &&
    new Set(v.map((item) => item.id)).size === v.length
  );
}

export function restoredCourses(value: unknown): StoredCourses | undefined {
  if (!object(value) || value['version'] !== 1) return undefined;
  const { last, ladder, rolls } = value;
  if (
    (last !== null && typeof last !== 'string') ||
    !records(ladder) ||
    !records(rolls) ||
    rolls.length > 20
  )
    return undefined;
  return { last, ladder, rolls };
}
