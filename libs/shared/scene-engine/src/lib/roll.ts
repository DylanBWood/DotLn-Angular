import type { Course } from './course';
import { objectiveKind } from './interpreter';
import { nextRandom } from './random';
import type { CompositionStep } from './types';

export function rolledCourse(seed: number, template: Course): Course {
  let cursor = seed;
  const draw = (low: number, high: number) => {
    const next = nextRandom(cursor);
    cursor = next.seed;
    return low + Math.floor(next.value * (high - low + 1));
  };
  const steps: CompositionStep[] = [];
  const walls = draw(1, 3);
  for (let i = 0; i < walls; i++) {
    const x = 34 + i * 20 + draw(0, 10);
    const segment = (y1: number, y2: number) =>
      steps.push({
        at: 0,
        kind: 'field.wall',
        toolId: 'wall',
        selection: [],
        params: { shape: steps.length + 1, x1: x, x2: x, y1, y2, thickness: 1 },
      });
    let top = 0;
    // Separate bands leave wall between two openings even at their widest.
    const centres = draw(1, 2) === 1 ? [draw(12, 68)] : [draw(12, 30), draw(50, 68)];
    for (const centre of centres) {
      const half = draw(4, 10) / 2;
      segment(top, centre - half);
      top = centre + half;
    }
    segment(top, template.scene.field.height);
  }
  steps.push({
    at: 0,
    kind: objectiveKind,
    toolId: 'objective',
    selection: [],
    params: { x: draw(96, 110), y: draw(16, 64) },
  });
  return { ...template, id: 'roll-' + seed, steps, marks: [] };
}
