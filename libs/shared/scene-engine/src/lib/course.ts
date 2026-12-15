import { nextRandom } from './random';
import type { CompositionStep, SceneDefinition, UnitId } from './types';

export type Card = Pick<CompositionStep, 'at' | 'kind' | 'toolId' | 'params'>;
export type Setup = readonly Card[];

export interface Mark {
  readonly figure: number;
  readonly proof: { readonly cards: Setup; readonly figure: number };
}

export interface Course {
  readonly id: string;
  readonly goal: string;
  readonly scene: SceneDefinition;
  readonly runners: readonly UnitId[];
  readonly steps: readonly CompositionStep[];
  readonly limit: number;
  readonly seeds: readonly number[];
  readonly scatter: number;
  readonly touch: number;
  readonly down: number;
  readonly hand: readonly string[];
  readonly house: { readonly cards: Setup; readonly figure: number | null };
  readonly marks: readonly Mark[];
}

export function startOf({ scene, runners, scatter }: Course, seed: number): SceneDefinition {
  // Narrow before the first increment so adjacent large seeds stay distinct.
  let cursor = seed >>> 0;
  const offset = () => {
    const draw = nextRandom(cursor);
    cursor = draw.seed;
    return scatter * (2 * draw.value - 1);
  };
  const units = scene.units.map((unit) => {
    if (!runners.includes(unit.id) || !scatter) return unit;
    // Rejection in the unit disc bounds the distance, including on a diagonal.
    let x, y;
    do {
      x = offset();
      y = offset();
    } while (x * x + y * y > scatter * scatter);
    return { ...unit, position: { x: unit.position.x + x, y: unit.position.y + y } };
  });
  return { ...scene, units, seed };
}

export const stepsOf = ({ steps, runners }: Course, cards: Setup): readonly CompositionStep[] => [
  ...steps,
  ...cards.map(({ toolId, kind, params, at }) => ({
    toolId,
    kind,
    params,
    at,
    selection: runners,
  })),
];
