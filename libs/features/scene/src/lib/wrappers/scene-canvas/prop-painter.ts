import {
  lineAt,
  type Need,
  type PropKind,
  type SceneFrame,
  uses,
} from '@dotln-angular/scene-engine';

import { type FieldView, toScreen } from './field-view';

export type CampColours = Readonly<Record<Need | 'ground' | 'line' | 'ink', string>>;

// Every silhouette has the same 24-unit drawing box. Paths stay in the field's own palette.
const icons: Record<PropKind, string> = {
  cookfire: 'M-9 9L8 6M-8 6L9 9M-5 3C-10 -2 -3 -5 -2 -10Q2 -7 2 -3L5 -6Q10 1 5 3Z',
  bunk: 'M-10 7V-8M-10 4H10V8M-10 -1H8Q10 -1 10 2V4M-6 -5H-3',
  bench: 'M-9 -7H9V-2H-9ZM-10 2H10M-7 2V8M7 2V8M-7 -2V2M7 -2V2',
  dartboard: 'M5 -7A9 9 0 1 0 8 -4M1 -4A4 4 0 1 0 4 -1M0 0L10 -10M6 -6V-10M6 -6H10',
};
const paths = new Map<PropKind, Path2D>();
export function drawIcon(ctx: CanvasRenderingContext2D, kind: PropKind, scale: number) {
  const path = paths.get(kind) ?? new Path2D(icons[kind]);
  paths.set(kind, path);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = 2;
  ctx.stroke(path);
}

function capacity(ctx: CanvasRenderingContext2D, radius: number, taken: number, total: number) {
  // Above twelve seats, show the occupied fraction as one arc even for a large imported count.
  const segments = Math.min(12, total);
  const turn = (2 * Math.PI) / segments;
  const filled = (taken / total) * segments;
  for (let i = 0; i < segments; i++) {
    const start = -Math.PI / 2 + i * turn;
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.32;
    ctx.beginPath();
    ctx.arc(0, 0, radius, start + 0.05, start + turn - 0.05);
    ctx.stroke();
    if (filled > i) {
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(0, 0, radius, start + 0.05, start + 0.05 + (turn - 0.1) * Math.min(1, filled - i));
      ctx.stroke();
    }
  }
}

export function paintProps(
  ctx: CanvasRenderingContext2D,
  frame: SceneFrame,
  view: FieldView,
  ink: CampColours,
) {
  for (const prop of frame.props) {
    const { x, y } = toScreen(view, prop.position);
    const { reach, need } = uses[prop.kind];
    const { using, waiting } = lineAt(frame.units, prop);
    const size = Math.max(0.6, Math.min(1.5, view.scale * 0.12));
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = ink[need];
    ctx.fillStyle = ink[need];
    ctx.globalAlpha = 0.09;
    ctx.beginPath();
    ctx.arc(0, 0, reach * view.scale, 0, 2 * Math.PI);
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.globalAlpha = 0.36;
    ctx.stroke();
    const radius = 15 * size;
    ctx.globalAlpha = 1;
    ctx.fillStyle = ink.ground;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.fill();
    capacity(ctx, radius, using.length, prop.places);
    ctx.globalAlpha = 1;
    ctx.fillStyle = ink[need];
    for (let i = 0; i < waiting.length; i++) {
      const offset = ((i % 6) - (Math.min(6, waiting.length) - 1) / 2) * 5;
      ctx.beginPath();
      ctx.arc(offset, radius + 6 + 5 * Math.floor(i / 6), 1.7, 0, 2 * Math.PI);
      ctx.fill();
    }
    drawIcon(ctx, prop.kind, size);
    ctx.restore();
  }
}
