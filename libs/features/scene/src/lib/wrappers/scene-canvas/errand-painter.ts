import type { SceneFrame } from '@dotln-angular/scene-engine';

import { type FieldView, toScreen } from './field-view';
import type { CampColours } from './prop-painter';

export function paintErrands(
  ctx: CanvasRenderingContext2D,
  frame: SceneFrame,
  view: FieldView,
  ink: CampColours,
) {
  if (!frame.props.length && !frame.objective) return;
  ctx.save();
  for (const unit of frame.units) {
    const { errand } = unit;
    if (!errand) continue;
    const returning = errand.ended !== null;
    const target = returning ? frame.objective : errand.prop.position;
    if (!target) continue;
    const start = toScreen(view, unit.position);
    const end = toScreen(view, target);
    ctx.strokeStyle = returning ? ink.ink : ink[errand.need];
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = errand.began !== null ? 0.8 : 0.58;
    ctx.setLineDash(
      errand.arrived === null || returning ? [6, 5] : errand.began === null ? [2, 3] : [],
    );
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }
  ctx.restore();
}
