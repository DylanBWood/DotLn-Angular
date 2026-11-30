import {
  eventWindow,
  type HitEvent,
  type SceneEvent,
  type SceneFrame,
} from '@dotln-angular/scene-engine';

export type LabelPlacement = 'overlap' | 'push' | 'mixed';
export interface LabelOptions {
  readonly placement: LabelPlacement;
  /** Height in field units and duration in ticks for an ordinary label. */
  readonly size: number;
  readonly stay: number;
}
export const criticalSizeFactor = 1.5;
export const criticalStayFactor = 1.5;
export const labelBounds = {
  minSize: 1.5,
  maxSize: 4,
  minStay: 18,
  maxStay: Math.floor(eventWindow / criticalStayFactor),
};
export const defaultLabelOptions: LabelOptions = { placement: 'mixed', size: 2.5, stay: 48 };

/** Keep the default box at least twelve CSS pixels tall while preserving the operator's size ratio. */
export function labelOptionsForScale(options: LabelOptions, fieldScale: number): LabelOptions {
  const minimumScale = 12 / defaultLabelOptions.size;
  return fieldScale >= minimumScale
    ? options
    : { ...options, size: (options.size * minimumScale) / fieldScale };
}

export interface LabelBox {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}
export interface FloatingLabel extends LabelBox {
  readonly text: string;
  readonly critical: boolean;
  readonly opacity: number;
}

const stayOf = (hit: HitEvent, options: LabelOptions) =>
  Math.ceil(options.stay * (hit.critical ? criticalStayFactor : 1));

export function visibleHit(
  event: SceneEvent,
  tick: number,
  options: LabelOptions,
): event is HitEvent {
  return (
    event.kind === 'hit' &&
    event.amount > 0 &&
    tick >= event.tick &&
    tick - event.tick < stayOf(event, options)
  );
}

export const boxesMeet = (a: LabelBox, b: LabelBox) =>
  a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;

/** The painter uses these exact boxes at the field's scale, including the space around the glyphs. */
export function labelDimensions(text: string, size: number, critical: boolean) {
  const height = size * (critical ? criticalSizeFactor : 1);
  return { height, width: height * (0.7 * text.length + 0.55) };
}

/** Search one column from the contact upwards, then downwards. Blockers are sorted bottom first. */
function clearColumn(
  label: FloatingLabel,
  blockers: readonly FloatingLabel[],
  height: number,
  gap: number,
) {
  let above = label;
  for (const other of blockers) {
    if (boxesMeet(above, other)) above = { ...above, y: other.y - above.height - gap };
  }
  if (above.y >= 0) return above;

  let below = label;
  for (let i = blockers.length - 1; i >= 0; i--) {
    const other = blockers[i];
    if (boxesMeet(below, other)) below = { ...below, y: other.y + other.height + gap };
  }
  return below.y + below.height <= height ? below : null;
}

function clearEarlier(
  label: FloatingLabel,
  earlier: readonly FloatingLabel[],
  placement: LabelPlacement,
  field: SceneFrame['field'],
  gap: number,
) {
  if (placement === 'overlap') return label;
  const blockers = earlier
    .filter((other) => placement === 'push' || label.critical || other.critical)
    .sort((a, b) => b.y - a.y);
  const direct = clearColumn(label, blockers, field.height, gap);
  if (direct) return direct;

  // A full column spills into the nearest available column. Box edges describe every gap.
  const lastX = Math.max(0, field.width - label.width);
  const edges = new Set([0, lastX]);
  for (const box of blockers) {
    edges.add(Math.max(0, box.x - label.width - gap));
    edges.add(Math.min(lastX, box.x + box.width + gap));
  }
  for (const x of [...edges].sort(
    (a, b) => Math.abs(a - label.x) - Math.abs(b - label.x) || a - b,
  )) {
    const candidate = clearColumn({ ...label, x }, blockers, field.height, gap);
    if (candidate) return candidate;
  }
  return null;
}

type LabelFrame = Pick<SceneFrame, 'units' | 'events' | 'frameNo' | 'field'>;

function placeHit(
  frame: LabelFrame,
  hit: HitEvent,
  options: LabelOptions,
  scale: number,
  placed: readonly FloatingLabel[],
): FloatingLabel | null {
  const progress = (frame.frameNo - hit.tick) / stayOf(hit, options);
  const text = String(Math.round(hit.amount * 100) / 100);
  const box = labelDimensions(text, options.size * scale, hit.critical);
  if (box.width > frame.field.width || box.height > frame.field.height) return null;
  const label = {
    ...box,
    text,
    critical: hit.critical,
    x: Math.max(0, Math.min(frame.field.width - box.width, hit.position.x - box.width / 2)),
    y: Math.max(
      0,
      Math.min(frame.field.height - box.height, hit.position.y - box.height - 2 - 7 * progress),
    ),
    opacity: Math.min(1, (1 - progress) * 3),
  };
  return clearEarlier(label, placed, options.placement, frame.field, 0.2 * scale);
}

export function floatingLabels(frame: LabelFrame, options: LabelOptions): FloatingLabel[] {
  const roster = new Map(frame.units.map(({ id }, index) => [id, index]));
  const hits = frame.events
    .filter((event) => visibleHit(event, frame.frameNo, options))
    .sort((a, b) => a.tick - b.tick || (roster.get(a.unitId) ?? 0) - (roster.get(b.unitId) ?? 0));

  const placed: FloatingLabel[] = [];
  let scale = 1;
  for (const hit of hits) {
    let candidate = placeHit(frame, hit, options, scale, placed);
    while (candidate === null) {
      // Keep every earlier box's horizontal centre and baseline. Shrinking inside its old
      // bounds opens space without moving a contact or introducing an intersection.
      const reduction = 0.8;
      scale *= reduction;
      for (const [index, earlier] of placed.entries()) {
        const width = earlier.width * reduction;
        const height = earlier.height * reduction;
        placed[index] = {
          ...earlier,
          width,
          height,
          x: earlier.x + (earlier.width - width) / 2,
          y: earlier.y + (earlier.height - height),
        };
      }
      candidate = placeHit(frame, hit, options, scale, placed);
    }
    placed.push(candidate);
  }
  return placed;
}
