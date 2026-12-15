import type {
  PreviewArrow,
  SceneFrame,
  SearchRecord,
  UnitFrame,
  UnitId,
  Vec2,
} from '@dotln-angular/scene-engine';

import {
  defaultLabelOptions,
  floatingLabels,
  labelOptionsForScale,
} from '../../mappers/floating-labels/floating-labels';
import type {
  SceneGhost,
  SceneRenderer,
  SceneRendererOptions,
} from '../../renderers/scene-renderer';
import { paintErrands } from './errand-painter';
import { type FieldView, fieldView, toScreen } from './field-view';
import { paintLabels } from './label-painter';
import { paintNeeds } from './needs-painter';
import { paintPaths } from './paths-painter';
import { type CampColours, paintProps } from './prop-painter';
import { paintGhostShots, paintShots } from './shot-painter';
import { paintVitals } from './vitals-painter';

const trailLength = 30;
// A trail is stroked in a few bands of fading strength, not one stroke per segment.
const trailBands = 4;
const trailStrength = 0.5;
// A glyph is never smaller than can be read at a glance on a small field.
const smallestGlyph = 4.5;
const ringGap = 4;
const labelGap = 4;
const labelHeight = 12;
const arrowScale = 1;
const groundStep = 10;
const rippleFrames = 45;
const rippleGrowth = 1.6;
// A frame number that leaps was a rewind or a replay, and a trail across it would be false.
const trailBreak = 8;
// A wall is never drawn thinner than this, in pixels, so a thin one still reads as a wall.
const thinnestWall = 3;
const routeDash = [5, 5];
const hitMark = 3;

/** The tokens the painter draws with, read when the surface is sized rather than every frame. */
interface PaintTokens extends CampColours {
  readonly read: (name: string) => string;
  readonly ground: string;
  readonly line: string;
  readonly muted: string;
  readonly ink: string;
  readonly accent: string;
  readonly objective: string;
  readonly ghost: string;
  readonly alert: string;
  readonly wall: string;
  readonly path: string;
  readonly searchOpen: string;
  readonly searchClosed: string;
  readonly ray: string;
  readonly font: string;
  readonly damage: string;
  readonly critical: string;
  readonly health: string;
}

function readTokens(element: Element): PaintTokens {
  const style = getComputedStyle(element);
  const read = (name: string) => style.getPropertyValue(name).trim();
  return {
    read,
    ground: read('--dotln-field-ground'),
    line: read('--dotln-field-line'),
    muted: read('--dotln-field-muted'),
    ink: read('--dotln-field-ink'),
    accent: read('--dotln-field-accent'),
    objective: read('--dotln-field-objective'),
    ghost: read('--dotln-field-ghost'),
    alert: read('--dotln-field-alert'),
    wall: read('--dotln-field-wall'),
    path: read('--dotln-field-path'),
    searchOpen: read('--dotln-field-search-open'),
    searchClosed: read('--dotln-field-search-closed'),
    ray: read('--dotln-field-ray'),
    font: read('--dotln-font'),
    damage: read('--dotln-field-damage'),
    critical: read('--dotln-field-critical'),
    health: read('--dotln-field-health'),
    food: read('--dotln-field-food'),
    rest: read('--dotln-field-rest'),
    company: read('--dotln-field-company'),
    fun: read('--dotln-field-fun'),
  };
}

const glyphRadius = (unit: UnitFrame, view: FieldView) =>
  Math.max(smallestGlyph, unit.radius * view.scale);

interface LabelBox {
  readonly left: number;
  readonly right: number;
  readonly top: number;
}

const overlaps = (a: LabelBox, b: LabelBox) =>
  a.left < b.right && b.left < a.right && Math.abs(a.top - b.top) < labelHeight;

const covers = (box: LabelBox, point: Vec2) =>
  point.x > box.left && point.x < box.right && point.y > box.top && point.y < box.top + labelHeight;

interface Figure {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly colour: string;
  readonly stride: number;
  readonly variant: number;
}

// The outlines are constant across colours, poses and zoom levels. Build each on first use.
const outlines = new Map<string, Path2D>();

// Keep the feet on the ground and turn
// the hood and eyes toward the heading, even when the animation is paused.
function paintFigure(
  ctx: CanvasRenderingContext2D,
  unit: UnitFrame,
  figure: Figure,
  ink: PaintTokens,
) {
  const { x, y, size, colour, stride, variant } = figure;
  const facing = unit.heading;
  const side = Math.abs(facing.x);
  const resting =
    unit.errand?.began != null && unit.errand.ended === null && unit.errand.prop.kind === 'bunk';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(((facing.x < 0 ? -1 : 1) * size) / 5, size / 5);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = 1;
  ctx.strokeStyle = ink.ground;
  function patch(path: string, fill: string) {
    let shape = outlines.get(path);
    if (!shape) {
      shape = new Path2D(path);
      outlines.set(path, shape);
    }
    ctx.fillStyle = fill;
    ctx.fill(shape);
    ctx.stroke(shape);
  }

  for (const leg of [-1, 1]) {
    ctx.save();
    ctx.translate(leg * (2 + stride * side), 5 - Math.max(0, leg * stride));
    patch('M-1 -1H1L2 1V2H-1.5Z', ink.muted);
    ctx.restore();
  }
  ctx.translate(0, resting ? 1 : -0.5 * Math.abs(stride));
  // Pack, coat and the two ends of a scarf.
  ctx.translate(-side, 0);
  patch('M-5 3V-1Q-5 -2 -4 -2H-2V4H-4Q-5 4 -5 3Z', ink.line);
  patch('M-3 -1L-4 4Q0 6 4 4L3 -1Z', colour);
  ctx.fillStyle = ink.ground;
  ctx.fillRect(-1, 1, 1, 3);
  ctx.translate(side, 0);
  patch('M-4 0L-6 3L-2 2L0 1L3 2L4 0Z', ink.damage);
  ctx.translate(side, 0);
  patch('M-5 -1V-3Q-5 -7 0 -7Q5 -7 5 -3V-1Q5 1 0 1Q-5 1 -5 -1Z', colour);
  if (variant === 0) patch('M-5 -4L-3 -7H3L5 -4L6 -3H-5Z', colour);
  if (variant === 1) patch('M-4 -5L-5 -8L-1 -6M2 -6L4 -8L4 -5', colour);
  if (variant === 2) patch('M-3 -6Q-2 -9 1 -7L2 -6Z', ink.damage);
  if (facing.y > -0.7) {
    ctx.translate(1.6 * side, facing.y);
    ctx.fillStyle = ink.ground;
    ctx.beginPath();
    ctx.ellipse(0, -2, 3.6, 2.1, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = ink.ink;
    for (const eye of [-1, 1])
      ctx.fillRect(eye * 1.45 - 0.45 + side * 0.6, resting ? -2 : -3, 1.2, resting ? 0.65 : 2);
  } else {
    ctx.fillStyle = ink.line;
    ctx.fillRect(-2, -2, 4, 1);
  }
  ctx.restore();
}

/** Paints a frame onto a 2D context in one pass, with no retained element per unit. */
export class CanvasSceneRenderer implements SceneRenderer {
  readonly #canvas: HTMLCanvasElement;
  readonly #context: CanvasRenderingContext2D;
  readonly #options: SceneRendererOptions;
  readonly #trails = new Map<UnitId, readonly Vec2[]>();
  #tokens: PaintTokens;
  #roles = new Map<string, string>();
  #width = 0;
  #height = 0;
  #ratio = 1;
  #lastFrame = -1;
  #field: object | null = null;
  #objective: Vec2 | null = null;
  #objectiveFrame = -rippleFrames;

  constructor(
    canvas: HTMLCanvasElement,
    context: CanvasRenderingContext2D,
    options: SceneRendererOptions,
  ) {
    this.#canvas = canvas;
    this.#context = context;
    this.#options = options;
    this.#tokens = readTokens(canvas);
  }

  resize(width: number, height: number, pixelRatio: number) {
    this.#width = width;
    this.#height = height;
    this.#ratio = pixelRatio;
    this.#canvas.width = Math.round(width * pixelRatio);
    this.#canvas.height = Math.round(height * pixelRatio);
    this.#tokens = readTokens(this.#canvas);
    this.#roles = new Map();
  }

  dispose() {
    this.#trails.clear();
  }

  draw(frame: SceneFrame, selection: readonly UnitId[], ghost: SceneGhost | null = null) {
    // Structured cloning gives each recording part a fresh field object.
    const paths = this.#options.paths?.();
    const identity = paths ?? frame.field;
    if (this.#field !== identity || frame.frameNo < this.#lastFrame) {
      this.#trails.clear();
      this.#objective = null;
      this.#objectiveFrame = -rippleFrames;
      this.#lastFrame = -1;
      this.#field = identity;
    }
    const view = fieldView(this.#width, this.#height, frame.field);
    this.#context.setTransform(this.#ratio, 0, 0, this.#ratio, 0, 0);
    this.#paintGround(frame, view);
    this.#paintSearch(view);
    this.#paintGeometry(frame, view);
    const layers = this.#options.layers?.();
    if (layers?.has('errands')) paintErrands(this.#context, frame, view, this.#tokens);
    paintProps(this.#context, frame, view, this.#tokens);
    const colours = this.#unitColours();
    if (paths) paintPaths(this.#context, view, paths, this.#tokens, colours);
    this.#paintObjective(frame, view);
    this.#paintRoutes(frame, selection, view);
    this.#paintFormation(frame, view);
    if (ghost) {
      this.#paintGhostUnits(ghost.units, view);
      paintGhostShots(this.#context, ghost.bullets, view, this.#tokens.ghost);
    }
    this.#paintTrails(frame, view);
    this.#paintRays(frame, view);
    this.#paintUnits(frame, selection, view, colours);
    paintShots(this.#context, frame, view, colours, this.#tokens, this.#options.motion());
    this.#paintCollisions(frame, view);
    if (ghost) this.#paintArrows(ghost.arrows, view);
    if (layers?.has('needs')) paintNeeds(this.#context, frame, view, this.#tokens);
    if (layers?.has('health')) paintVitals(this.#context, frame.units, view, this.#tokens);
    if (layers?.has('numbers')) {
      const options = labelOptionsForScale(
        this.#options.labels?.() ?? defaultLabelOptions,
        view.scale,
      );
      const labels = floatingLabels(frame, options);
      paintLabels(this.#context, labels, view, this.#tokens);
    }
    this.#lastFrame = frame.frameNo;
  }

  #paintGround(frame: SceneFrame, view: FieldView) {
    const context = this.#context;
    const { ground, line } = this.#tokens;
    const { width, height } = frame.field;
    context.fillStyle = ground;
    context.fillRect(0, 0, this.#width, this.#height);
    context.fillStyle = line;
    for (let x = groundStep; x < width; x += groundStep) {
      for (let y = groundStep; y < height; y += groundStep) {
        const dot = toScreen(view, { x, y });
        context.fillRect(dot.x - 0.75, dot.y - 0.75, 1.5, 1.5);
      }
    }
    context.strokeStyle = line;
    context.lineWidth = 1;
    context.strokeRect(
      view.left + 0.5,
      view.top + 0.5,
      width * view.scale - 1,
      height * view.scale - 1,
    );
  }

  /** The cells the shown search closed, and the frontier it left, shaded. */
  #paintSearch(view: FieldView) {
    const search = this.#options.search?.() ?? null;
    if (search === null) return;
    this.#shadeCells(search, search.closed, this.#tokens.searchClosed, view);
    this.#shadeCells(search, search.open, this.#tokens.searchOpen, view);
  }

  #shadeCells(search: SearchRecord, cells: readonly number[], colour: string, view: FieldView) {
    const context = this.#context;
    const size = search.cellSize * view.scale;
    context.fillStyle = colour;
    for (const cell of cells) {
      const corner = toScreen(view, {
        x: (cell % search.columns) * search.cellSize,
        y: Math.floor(cell / search.columns) * search.cellSize,
      });
      context.fillRect(corner.x + 0.5, corner.y + 0.5, size - 1, size - 1);
    }
  }

  /** Walls as bars as thick as they are, obstacles as discs. */
  #paintGeometry(frame: SceneFrame, view: FieldView) {
    const context = this.#context;
    const { walls, obstacles } = frame.geometry;
    context.strokeStyle = this.#tokens.wall;
    context.fillStyle = this.#tokens.wall;
    context.lineCap = 'round';
    for (const { from, to, thickness } of walls) {
      const start = toScreen(view, from);
      const end = toScreen(view, to);
      context.lineWidth = Math.max(thinnestWall, thickness * view.scale);
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      context.stroke();
    }
    for (const { centre, radius } of obstacles) {
      const { x, y } = toScreen(view, centre);
      context.beginPath();
      context.arc(x, y, Math.max(thinnestWall / 2, radius * view.scale), 0, 2 * Math.PI);
      context.fill();
    }
    context.lineCap = 'butt';
  }

  /** The route still ahead of each selected unit, as a faint dashed line. */
  #paintRoutes(frame: SceneFrame, selection: readonly UnitId[], view: FieldView) {
    const selected = new Set(selection);
    const context = this.#context;
    context.strokeStyle = this.#tokens.path;
    context.lineWidth = 1.5;
    context.setLineDash(routeDash);
    for (const { id, ahead } of frame.routes) {
      if (!selected.has(id) || ahead.length < 2) continue;
      context.beginPath();
      ahead.forEach((point, index) => {
        const { x, y } = toScreen(view, point);
        if (index === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      });
      context.stroke();
    }
    context.setLineDash([]);
  }

  /** Obstacle and wall avoidance's rays, each marked where it met something. */
  #paintRays(frame: SceneFrame, view: FieldView) {
    const context = this.#context;
    context.lineWidth = 1;
    for (const { from, to, hit } of frame.rays) {
      const start = toScreen(view, from);
      const end = toScreen(view, to);
      context.strokeStyle = this.#tokens.ray;
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      context.stroke();
      if (!hit) continue;
      context.fillStyle = this.#tokens.alert;
      context.beginPath();
      context.arc(end.x, end.y, hitMark, 0, 2 * Math.PI);
      context.fill();
    }
  }

  #paintObjective(frame: SceneFrame, view: FieldView) {
    const { objective } = frame;
    if (objective === null) {
      this.#objective = null;
      return;
    }
    if (objective.x !== this.#objective?.x || objective.y !== this.#objective?.y)
      this.#objectiveFrame = frame.frameNo;
    this.#objective = objective;
    const context = this.#context;
    const { x, y } = toScreen(view, objective);
    context.strokeStyle = this.#tokens.objective;
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(x, y, 9, 0, 2 * Math.PI);
    context.moveTo(x - 14, y);
    context.lineTo(x - 5, y);
    context.moveTo(x + 5, y);
    context.lineTo(x + 14, y);
    context.moveTo(x, y - 14);
    context.lineTo(x, y - 5);
    context.moveTo(x, y + 5);
    context.lineTo(x, y + 14);
    context.stroke();

    const age = frame.frameNo - this.#objectiveFrame;
    if (this.#options.motion() && age >= 0 && age < rippleFrames) {
      context.globalAlpha = 1 - age / rippleFrames;
      context.beginPath();
      context.arc(x, y, 9 + age * rippleGrowth, 0, 2 * Math.PI);
      context.stroke();
      context.globalAlpha = 1;
    }
  }

  #paintFormation(frame: SceneFrame, view: FieldView) {
    const context = this.#context;
    const { muted, line } = this.#tokens;
    context.strokeStyle = line;
    context.lineWidth = 1;
    for (const slot of frame.slots) {
      const { x, y } = toScreen(view, slot);
      context.beginPath();
      context.arc(x, y, 4, 0, 2 * Math.PI);
      context.stroke();
    }
    context.fillStyle = muted;
    for (const anchor of frame.anchors) {
      const { x, y } = toScreen(view, anchor);
      context.beginPath();
      context.moveTo(x, y - 5);
      context.lineTo(x + 5, y);
      context.lineTo(x, y + 5);
      context.lineTo(x - 5, y);
      context.closePath();
      context.fill();
    }
  }

  /** An arrowhead along the unit's heading: it reads as something going somewhere. */
  #traceGlyph(unit: UnitFrame, view: FieldView) {
    const context = this.#context;
    const { x, y } = toScreen(view, unit.position);
    const size = glyphRadius(unit, view);
    const { x: forward, y: across } = unit.heading;
    const nose = 1.7 * size;
    const tail = 1.1 * size;
    const wing = 1.05 * size;
    const notch = 0.45 * size;
    context.beginPath();
    context.moveTo(x + forward * nose, y + across * nose);
    context.lineTo(x - forward * tail - across * wing, y - across * tail + forward * wing);
    context.lineTo(x - forward * notch, y - across * notch);
    context.lineTo(x - forward * tail + across * wing, y - across * tail - forward * wing);
    context.closePath();
  }

  #paintGhostUnits(units: readonly UnitFrame[], view: FieldView) {
    const context = this.#context;
    context.fillStyle = this.#tokens.ghost;
    for (const unit of units) {
      this.#traceGlyph(unit, view);
      context.fill();
    }
  }

  #paintTrails(frame: SceneFrame, view: FieldView) {
    if (!this.#options.motion()) {
      this.#trails.clear();
      return;
    }
    const gap = frame.frameNo - this.#lastFrame;
    if (gap < 0 || gap > trailBreak) this.#trails.clear();
    const context = this.#context;
    const colours = this.#unitColours();
    context.lineWidth = 1.5;
    context.lineCap = 'round';
    for (const unit of frame.units) {
      const known = this.#trails.get(unit.id) ?? [];
      const moved = known.at(-1) !== unit.position;
      const trail = gap !== 0 && moved ? [...known, unit.position].slice(-trailLength) : known;
      this.#trails.set(unit.id, trail);
      context.strokeStyle = colours.get(unit.id) ?? this.#tokens.ink;
      for (let band = 0; band < trailBands; band += 1) {
        const from = Math.floor((band * (trail.length - 1)) / trailBands);
        const to = Math.floor(((band + 1) * (trail.length - 1)) / trailBands);
        if (to <= from) continue;
        context.globalAlpha = ((band + 1) / trailBands) * trailStrength;
        context.beginPath();
        for (let index = from; index <= to; index += 1) {
          const point = toScreen(view, trail[index]);
          if (index === from) context.moveTo(point.x, point.y);
          else context.lineTo(point.x, point.y);
        }
        context.stroke();
      }
    }
    context.globalAlpha = 1;
  }

  /** A spark where two units overlap, so a collision is seen and not only counted. */
  #paintCollisions(frame: SceneFrame, view: FieldView) {
    const context = this.#context;
    context.strokeStyle = this.#tokens.alert;
    context.lineWidth = 1.5;
    for (const collision of frame.collisions) {
      const { x, y } = toScreen(view, collision);
      context.beginPath();
      context.arc(x, y, 7, 0, 2 * Math.PI);
      context.stroke();
    }
  }

  #roleColour(role: string) {
    const known = this.#roles.get(role);
    if (known) return known;
    const colour = this.#tokens.read(`--dotln-role-${role}`) || this.#tokens.ink;
    this.#roles.set(role, colour);
    return colour;
  }

  #unitColours() {
    return new Map(
      this.#options.styles().map(({ id, role }) => [id, this.#roleColour(role)] as const),
    );
  }

  #paintUnits(
    frame: SceneFrame,
    selection: readonly UnitId[],
    view: FieldView,
    colours: ReadonlyMap<UnitId, string>,
  ) {
    const context = this.#context;
    const selected = new Set(selection);
    const { accent, ink, objective, font } = this.#tokens;
    const labels = new Map(this.#options.styles().map(({ id, label }) => [id, label]));
    const placed: LabelBox[] = [];
    const centres = frame.units.map((unit) => toScreen(view, unit.position));
    context.font = `500 11px ${font}`;
    context.textAlign = 'center';
    context.textBaseline = 'top';
    const layers = this.#options.layers?.();
    const figures = layers?.has('figures');
    const compact = layers?.has('needs') && view.scale < 5;
    const animate = this.#options.motion();
    for (const [index, unit] of frame.units.entries()) {
      const { x, y } = toScreen(view, unit.position);
      const colour = colours.get(unit.id) ?? ink;
      const minimum = figures ? Math.min(6, view.scale * 1.3) : 0;
      const size = Math.max(minimum, glyphRadius(unit, view));
      const ring = selected.has(unit.id) ? size + ringGap : 0;
      if (ring > 0) {
        context.strokeStyle = accent;
        context.lineWidth = 1.5;
        context.beginPath();
        context.arc(x, y, ring, 0, 2 * Math.PI);
        context.stroke();
      }
      if (unit.activity === 'stalled') {
        context.strokeStyle = objective;
        context.lineWidth = 1.5;
        context.setLineDash([3, 3]);
        context.beginPath();
        context.arc(x, y, size + ringGap + 3, 0, 2 * Math.PI);
        context.stroke();
        context.setLineDash([]);
      }
      context.fillStyle = colour;
      context.globalAlpha = unit.activity === 'down' ? 0.35 : 1;
      if (figures) {
        const walking = animate && Math.hypot(unit.velocity.x, unit.velocity.y) > 0.5;
        const stride = walking ? Math.sin(frame.frameNo * 0.32 + index) : 0;
        paintFigure(
          context,
          unit,
          { x, y, size, colour, stride, variant: index % 4 },
          this.#tokens,
        );
        context.fillStyle = colour;
      } else {
        this.#traceGlyph(unit, view);
        context.fill();
      }
      context.globalAlpha = 1;
      // A crowded label yields to other labels and units; the text layer still has them all.
      const label = labels.get(unit.id);
      if (!label || (unit.needs && compact)) continue;
      const half = context.measureText(label).width / 2;
      const top = y + Math.max(size * 1.7, ring) + labelGap;
      const box = { left: x - half, right: x + half, top };
      const crowded =
        placed.some((other) => overlaps(box, other)) ||
        centres.some((centre) => covers(box, centre));
      if (crowded) continue;
      placed.push(box);
      context.fillText(label, x, top);
    }
  }

  #paintArrows(arrows: readonly PreviewArrow[], view: FieldView) {
    const context = this.#context;
    context.strokeStyle = this.#tokens.ghost;
    context.lineWidth = 1.5;
    for (const { position, acceleration } of arrows) {
      const from = toScreen(view, position);
      const to = {
        x: from.x + acceleration.x * arrowScale,
        y: from.y + acceleration.y * arrowScale,
      };
      const size = Math.hypot(to.x - from.x, to.y - from.y);
      if (size < 2) continue;
      const along = { x: (to.x - from.x) / size, y: (to.y - from.y) / size };
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.lineTo(to.x - along.x * 6 - along.y * 4, to.y - along.y * 6 + along.x * 4);
      context.moveTo(to.x, to.y);
      context.lineTo(to.x - along.x * 6 + along.y * 4, to.y - along.y * 6 - along.x * 4);
      context.stroke();
    }
  }
}
