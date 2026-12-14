import type { CompositionStep, Need, Prop, PropKind, Vec2 } from './types';

// The order is part of the saved step format.
export const propKinds: readonly PropKind[] = ['cookfire', 'bunk', 'bench', 'dartboard'];

interface Use {
  readonly need: Need;
  readonly relief: number;
  readonly cost?: { readonly need: Need; readonly rate: number };
  readonly useSeconds: number;
  readonly places: number;
  readonly reach: number;
}

export const uses: Readonly<Record<PropKind, Use>> = {
  cookfire: { need: 'food', relief: 25, useSeconds: 3, places: 3, reach: 4 },
  bunk: {
    need: 'rest',
    relief: 12,
    cost: { need: 'company', rate: 3 },
    useSeconds: 6,
    places: 1,
    reach: 2.5,
  },
  bench: { need: 'company', relief: 15, useSeconds: 4, places: 3, reach: 3 },
  dartboard: {
    need: 'fun',
    relief: 20,
    cost: { need: 'rest', rate: 4 },
    useSeconds: 3,
    places: 2,
    reach: 3,
  },
};

export function propFrom(params: CompositionStep['params'], position: Vec2, shape: number): Prop {
  const kind = propKinds[params['prop']];
  return {
    kind,
    position,
    shape,
    places: params['places'] ?? uses[kind].places,
    useSeconds: params['use-seconds'] ?? uses[kind].useSeconds,
  };
}
