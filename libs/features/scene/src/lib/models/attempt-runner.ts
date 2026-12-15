import type {
  AttemptResult,
  Course,
  SceneFrame,
  Setup,
  UnitId,
  Vec2,
} from '@dotln-angular/scene-engine';

export interface Attempt {
  readonly course: Course;
  readonly cards: Setup;
  readonly seed: number;
  readonly key: string;
}

// The schema gives a ladder entry two proof marks and a generated course none.
// A ladder author is free to choose an id that also occurs in a roll address.
export const courseKey = (c: Course) => (c.marks.length ? 'ladder:' : 'roll:') + c.id;
const signatures = new WeakMap<Setup, string>();

function signature(cards: Setup) {
  let value = signatures.get(cards);
  if (value === undefined) {
    value = JSON.stringify(
      cards.map(({ kind, toolId, at, params }) => [
        kind,
        toolId,
        at,
        Object.keys(params)
          .sort()
          .map((k) => [k, params[k]]),
      ]),
    );
    signatures.set(cards, value);
  }
  return value;
}
export function attempt(course: Course, cards: Setup, seed: number): Attempt {
  return { course, cards, seed, key: JSON.stringify([courseKey(course), signature(cards), seed]) };
}

export type Request = Attempt &
  ({ readonly want: 'result' | 'recording' } | { readonly want: 'drawing'; readonly tick: number });

export interface Paths {
  readonly lines: readonly { id: UnitId; points: Float32Array }[];
  readonly contacts: readonly Vec2[];
  readonly downs: readonly Vec2[];
}

export interface Drawing {
  readonly tick: number;
  readonly frame: SceneFrame;
  readonly paths: Paths;
}

export type Reply =
  | { readonly key: string; readonly first: number; readonly frames: readonly SceneFrame[] }
  | { readonly key: string; readonly result: AttemptResult; readonly drawing?: Drawing };

export type Answer = (reply: Reply) => void;

export interface AttemptRunner {
  readonly capacity: number;
  run(request: Request, reply: Answer): void;
  destroy?(): void;
}
