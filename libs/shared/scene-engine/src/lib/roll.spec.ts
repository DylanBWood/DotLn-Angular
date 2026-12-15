import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import { vi } from 'vitest';

import { type Course, startOf } from './course';
import { rolledCourse } from './roll';
import type { CompositionStep } from './types';

const read = (name: string) =>
  JSON.parse(
    readFileSync(
      resolve(
        import.meta.dirname,
        '../../../../features/scene/src/testing/fixtures',
        name + '.json',
      ),
      'utf8',
    ),
  );
const template: Course = read('scene-courses').roll;
const seeds = Array.from({ length: 40 }, (_, i) => i + 1);
const ground = (steps: readonly CompositionStep[]) =>
  JSON.stringify(
    steps
      .map(({ kind, params: p }) =>
        kind === 'field.wall'
          ? [
              [p['x1'], p['y1']],
              [p['x2'], p['y2']],
            ].sort()
          : [p['x'], p['y']],
      )
      .map((segment) => JSON.stringify(segment))
      .sort(),
  );

it('compares the same segments in another order as one ground and finds forty different grounds', () => {
  const rolls = seeds.map((seed) => rolledCourse(seed, template));
  const steps = rolls[0].steps;
  const reverse = [...steps].reverse().map((step) => {
    const p = step.params;
    return step.kind === 'field.wall'
      ? {
          ...step,
          params: { shape: p['shape'] + 10, x1: p['x2'], x2: p['x1'], y1: p['y2'], y2: p['y1'] },
        }
      : step;
  });
  expect(ground(reverse)).toBe(ground(steps));
  expect(new Set(rolls.map((course) => ground(course.steps))).size).toBe(40);
});

it('draws both ground and starts from the seed alone', () => {
  const random = vi.spyOn(Math, 'random').mockImplementation(() => {
    throw new Error('unseeded');
  });
  try {
    for (const seed of seeds) {
      const course = rolledCourse(seed, template);
      expect(JSON.stringify(course)).toBe(JSON.stringify(rolledCourse(seed, template)));
      for (const start of course.seeds) expect(startOf(course, start).seed).toBe(start);
    }
  } finally {
    random.mockRestore();
  }
});

it('each of the first forty seeds meets the schema and leaves one or two doors in each wall', () => {
  const ajv = new Ajv2020({ allowUnionTypes: true });
  for (const version of ['scene-v0', 'scene-v1', 'scene-courses-v1'])
    ajv.addSchema(read(version + '.schema'), 'urn:dotln:' + version);
  const validate = ajv.compile({ $ref: 'urn:dotln:scene-courses-v1#/$defs/course' });
  for (const seed of seeds) {
    const course = rolledCourse(seed, template);
    expect(validate(course)).toBe(true);
    expect(course).toMatchObject({
      runners: template.runners,
      house: template.house,
      hand: template.hand,
      marks: [],
    });
    const walls = course.steps.filter((s) => s.kind === 'field.wall').map((s) => s.params);
    const columns = new Set(walls.map((p) => p['x1']));
    expect(columns.size).toBeGreaterThanOrEqual(1);
    expect(columns.size).toBeLessThanOrEqual(3);
    for (const x of columns) {
      const segments = walls.filter((p) => p['x1'] === x).sort((a, b) => a['y1'] - b['y1']);
      expect([2, 3]).toContain(segments.length);
      expect(segments[0]['y1']).toBe(0);
      expect(segments.at(-1)?.['y2']).toBe(80);
      segments.forEach((p, i) => {
        expect(p['x2']).toBe(x);
        expect(p['y2']).toBeGreaterThan(p['y1']);
        if (i) {
          const width = p['y1'] - segments[i - 1]['y2'];
          expect(width).toBeGreaterThanOrEqual(4);
          expect(width).toBeLessThanOrEqual(10);
        }
      });
    }
    expect(course.steps.find((s) => s.kind === 'objective.set')?.params['x']).toBeGreaterThan(90);
  }
});
