import type { Card, Course, Setup } from '@dotln-angular/scene-engine';

import { defaultParams, isCostParam, paramChoices, type SceneTool, stepSize } from './tool-mapper';

export interface Focus {
  readonly index: number;
  readonly name: string;
}
export interface Edit extends Focus {
  readonly value: number;
}

export const cardOf = (tool: SceneTool): Card => ({
  toolId: tool.id,
  kind: tool.faces.transform.kind,
  params: defaultParams(tool.faces.transform),
  at: 0,
});

export function deckOf(course: Course, tools: readonly SceneTool[], cards: Setup) {
  return cards.map((card, index) => {
    const tool = tools.find((t) => t.id === card.toolId);
    const knobs = (tool?.faces.transform.params ?? []).map((spec) => ({
      index,
      name: spec.name,
      min: spec.min,
      max: spec.max,
      default: spec.default,
      step: stepSize(spec),
      choices: paramChoices(spec),
      numeric: isCostParam(spec),
      value: card.params[spec.name],
    }));
    const start = {
      index,
      name: 'start',
      min: 0,
      max: course.limit / 60,
      default: 0,
      step: 0.5,
      choices: [],
      numeric: false,
      value: card.at / 60,
    };
    return { id: card.toolId, title: tool?.title, knobs: [...knobs, start] };
  });
}

export type Deck = ReturnType<typeof deckOf>;
export type Knob = Deck[number]['knobs'][number];

export function changed(cards: Setup, { index, name, value }: Edit): Setup {
  return cards.map((card, i) =>
    i !== index
      ? card
      : name === 'start'
        ? { ...card, at: Math.round(value * 60) }
        : { ...card, params: { ...card.params, [name]: value } },
  );
}

export function samplesOf(knob: Knob) {
  if (knob.choices.length) return knob.choices.map((choice) => choice.value);
  const steps = Math.floor((knob.max - knob.min) / knob.step + 1e-8);
  const intervals = Math.min(16, steps);
  return Array.from({ length: intervals + 1 }, (_, i) => {
    const step = intervals ? Math.round((i * steps) / intervals) : 0;
    return Number((knob.min + step * knob.step).toFixed(10));
  });
}

export function marksOf(course: Course, best: number | null, house: number | null | undefined) {
  return [house, ...course.marks.map((m) => m.figure)].map((figure, i) => ({
    figure,
    earned:
      best !== null &&
      figure !== undefined &&
      (figure === null || (i === 0 ? best < figure : best <= figure)),
  }));
}

export interface Sample {
  readonly value: number;
  readonly figure: number | null | undefined;
}

export function curveOf(knob: Knob, samples: readonly Sample[]) {
  const scores = samples.flatMap((s) => s.figure ?? []);
  const low = Math.min(...scores),
    high = Math.max(...scores);
  const x = (v: number) => (100 * (v - knob.min)) / (knob.max - knob.min || 1);
  const points = samples.map(({ value, figure }) => ({
    value,
    figure,
    x: x(value),
    y: figure == null ? null : high === low ? 15 : 2 + (25 * (high - figure)) / (high - low),
  }));
  const gaps = points.filter((p) => p.figure === null).length;
  const ready = gaps + scores.length;
  return {
    index: knob.index,
    name: knob.name,
    dot: x(knob.value),
    points,
    low: points.find((p) => p.figure === low),
    flat: high === low && scores.length === samples.length,
    gaps,
    ready,
    segments: points
      .slice(1)
      .flatMap((p, i) =>
        p.y === null || points[i].y === null ? [] : [{ from: points[i], to: p }],
      ),
  };
}

export type Curve = ReturnType<typeof curveOf>;

export const sparkline = (figures: readonly number[]) => {
  const low = Math.min(...figures),
    span = Math.max(...figures) - low;
  return figures
    .map((n, i) =>
      [(i * 100) / Math.max(1, figures.length - 1), span ? 3 + (22 * (n - low)) / span : 14].join(
        ',',
      ),
    )
    .join(' ');
};
