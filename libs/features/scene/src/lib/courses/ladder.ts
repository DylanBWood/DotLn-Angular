import type { ParamSpec } from '@dotln-angular/models';
import type { Course, Setup } from '@dotln-angular/scene-engine';

import { paramChoices, type SceneTool, stepSize } from '../mappers/tool-mapper';

export interface Ladder {
  readonly courses: readonly Course[];
  readonly roll: Course;
}

// The bundled JSON is checked against the schema and the catalog before delivery.
export const ladderOf = (document: unknown): Ladder => document as Ladder;

export function legalValue(spec: ParamSpec, value: number) {
  if (!Number.isFinite(value) || value < spec.min || value > spec.max) return false;
  if (value === spec.default) return true;
  const choices = paramChoices(spec);
  if (choices.length) return choices.some((c) => c.value === value);
  const steps = (value - spec.min) / stepSize(spec);
  return Math.abs(steps - Math.round(steps)) < 1e-8;
}

export function playable(course: Course, tools: readonly SceneTool[], cards: Setup) {
  return cards.every(({ toolId, kind, at, params }) => {
    const transform = tools.find((t) => t.id === toolId)?.faces.transform;
    return (
      course.hand.includes(toolId) &&
      transform?.kind === kind &&
      at >= 0 &&
      at <= course.limit &&
      at % 30 === 0 &&
      Object.keys(params).length === transform.params.length &&
      transform.params.every((spec) => legalValue(spec, params[spec.name]))
    );
  });
}
