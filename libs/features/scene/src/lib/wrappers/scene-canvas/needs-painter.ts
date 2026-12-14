import { type Levels, needs, type SceneFrame } from '@dotln-angular/scene-engine';

import { type FieldView, toScreen } from './field-view';
import { type CampColours, drawIcon } from './prop-painter';

function strongestMark(
  ctx: CanvasRenderingContext2D,
  levels: Levels,
  press: number,
  ink: CampColours,
) {
  const need = needs.reduce((a, b) => (levels[b] > levels[a] ? b : a));
  if (levels[need] < press) return;
  ctx.translate(0, -7);
  ctx.strokeStyle = ink[need];
  const icons = { food: 'cookfire', rest: 'bunk', company: 'bench', fun: 'dartboard' } as const;
  drawIcon(ctx, icons[need], 0.68);
}

export function paintNeeds(
  ctx: CanvasRenderingContext2D,
  frame: SceneFrame,
  view: FieldView,
  ink: CampColours,
) {
  for (const unit of frame.units) {
    if (!unit.needs || unit.press === null || unit.activity === 'down') continue;
    const { x, y } = toScreen(view, unit.position);
    const lift =
      Math.max(5, unit.radius * view.scale) * 1.7 + (unit.health < unit.maxHealth ? 11 : 4);
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y - lift));
    const scale = Math.max(0.6, Math.min(1.5, view.scale / 9));
    ctx.scale(scale, scale);
    strongestMark(ctx, unit.needs, unit.press, ink);
    ctx.restore();
  }
}
