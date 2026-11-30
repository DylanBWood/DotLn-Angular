import type { SceneFrame, UnitId } from '@dotln-angular/scene-engine';

import { mapFrameToRows } from '../mappers/frame-mapper';
import type { UnitRow } from '../models/scene-view-model';
import type { SceneRenderer } from './scene-renderer';

/**
 * Renders each piece and its recent hits as text, including separate contacts on the same tick.
 * It holds plain rows rather than a signal, so the facade can publish a frame in one signal write.
 */
export class TextSceneRenderer implements SceneRenderer {
  rows: readonly UnitRow[] = [];

  draw(frame: SceneFrame, selection: readonly UnitId[]) {
    this.rows = mapFrameToRows(frame, selection);
  }

  resize() {
    // Text reflows on its own.
  }

  dispose() {
    this.rows = [];
  }
}
