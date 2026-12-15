import type {
  PreviewArrow,
  SceneFrame,
  SearchRecord,
  UnitFrame,
  UnitId,
} from '@dotln-angular/scene-engine';

import type { LabelOptions } from '../mappers/floating-labels/floating-labels';
import type { Paths } from '../models/attempt-runner';
import type { SceneLayerId } from '../models/scene-view-model';

/** What is drawn faintly over a frame: a preview's arrows and a compared branch's units and streaks. */
export interface SceneGhost {
  readonly arrows: readonly PreviewArrow[];
  readonly bullets: SceneFrame['bullets'];
  readonly units: readonly UnitFrame[];
}

/** How a painter shows one unit: the label a person reads and the role its colour comes from. */
export interface SceneUnitStyle {
  readonly id: UnitId;
  readonly label: string;
  readonly role: string;
}

/** What every painter is made with, beside the surface it paints on. */
export interface SceneRendererOptions {
  /** The label and role of each unit, read at draw time so a label switch shows at once. */
  readonly styles: () => readonly SceneUnitStyle[];
  /** Whether motion effects draw: trails and ripples. Reduced motion turns them off. */
  readonly motion: () => boolean;
  /** An attempt's whole paths with where each touch began and each runner went down, or none. */
  readonly paths?: () => Paths | undefined;
  /** The search shaded on the field, or none. */
  readonly search?: () => SearchRecord | null;
  readonly layers?: () => ReadonlySet<SceneLayerId>;
  readonly labels?: () => LabelOptions;
}

/**
 * The seam between the engine and whatever shows it. The engine emits a frame; a renderer shows
 * it. A later painter implements this same interface without the engine or the feature changing.
 */
export interface SceneRenderer {
  draw(frame: SceneFrame, selection: readonly UnitId[], ghost?: SceneGhost | null): void;
  resize(width: number, height: number, pixelRatio: number): void;
  dispose(): void;
}
