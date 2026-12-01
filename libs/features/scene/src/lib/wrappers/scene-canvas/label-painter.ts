import type { FloatingLabel } from '../../mappers/floating-labels/floating-labels';
import { type FieldView, toScreen } from './field-view';

export function paintLabels(
  context: CanvasRenderingContext2D,
  labels: readonly FloatingLabel[],
  view: FieldView,
  tokens: { font: string; ground: string; damage: string; critical: string },
) {
  if (!labels.length) return;
  context.save();
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  for (const label of labels) {
    const { x, y } = toScreen(view, label);
    const width = label.width * view.scale;
    const height = label.height * view.scale;
    context.globalAlpha = label.opacity;
    context.fillStyle = tokens.ground;
    context.fillRect(x, y, width, height);
    context.fillStyle = label.critical ? tokens.critical : tokens.damage;
    context.font = `${label.critical ? 800 : 650} ${height * 0.83}px ${tokens.font}`;
    context.fillText(label.text, x + width / 2, y + height / 2, width);
  }
  context.restore();
}
