import type { UnitId } from '@dotln-angular/scene-engine';

import type { Paths } from '../../models/attempt-runner';
import { type FieldView, toScreen } from './field-view';

interface Colours {
  readonly path: string;
  readonly objective: string;
  readonly alert: string;
}

/** One stroke per runner. Coalesce subpixel steps but always include the last position. */
export function paintPaths(
  context: CanvasRenderingContext2D,
  view: FieldView,
  paths: Paths,
  colours: Colours,
  units: ReadonlyMap<UnitId, string>,
) {
  const { left, top, scale } = view;
  context.save();
  context.globalAlpha = 0.6;
  context.lineWidth = Math.max(1.1, scale * 0.16);
  context.lineJoin = 'round';
  for (const { id, points } of paths.lines) {
    context.strokeStyle = units.get(id) ?? colours.path;
    let x = points[0],
      y = points[1];
    context.beginPath();
    context.moveTo(left + x * scale, top + y * scale);
    for (let i = 2; i < points.length; i += 2) {
      const dx = points[i] - x,
        dy = points[i + 1] - y;
      if (i + 2 < points.length && (dx * dx + dy * dy) * scale * scale < 2) continue;
      x = points[i];
      y = points[i + 1];
      context.lineTo(left + x * scale, top + y * scale);
    }
    context.stroke();
  }
  context.globalAlpha = 1;
  context.strokeStyle = colours.objective;
  const r = Math.max(2, scale * 0.38);
  for (const point of paths.contacts) {
    const { x, y } = toScreen(view, point);
    context.beginPath();
    context.arc(x, y, r, 0, Math.PI * 2);
    context.stroke();
  }
  context.strokeStyle = colours.alert;
  context.lineWidth = Math.max(2, scale * 0.25);
  const d = Math.max(4, scale * 0.8);
  for (const point of paths.downs) {
    const { x, y } = toScreen(view, point);
    context.beginPath();
    context.moveTo(x - d, y - d);
    context.lineTo(x + d, y + d);
    context.moveTo(x - d, y + d);
    context.lineTo(x + d, y - d);
    context.stroke();
  }
  context.restore();
}
