import type { UnitFrame } from '@dotln-angular/scene-engine';

import { type FieldView, toScreen } from './field-view';

export function paintVitals(
  context: CanvasRenderingContext2D,
  units: readonly UnitFrame[],
  view: FieldView,
  tokens: { ground: string; line: string; health: string },
) {
  for (const unit of units) {
    if (unit.health >= unit.maxHealth) continue;
    const point = toScreen(view, unit.position);
    const width = Math.max(12, unit.radius * 4 * view.scale);
    const height = Math.max(2, Math.min(5, view.scale * 0.45));
    const x = point.x - width / 2;
    const y = point.y - Math.max(5, unit.radius * view.scale) * 1.7 - height - 2;
    context.fillStyle = tokens.ground;
    context.fillRect(x - 1, y - 1, width + 2, height + 2);
    context.fillStyle = tokens.line;
    context.fillRect(x, y, width, height);
    context.fillStyle = tokens.health;
    context.fillRect(x, y, (width * unit.health) / unit.maxHealth, height);
  }
}
