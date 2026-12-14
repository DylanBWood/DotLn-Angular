import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { TPipe } from '@dotln-angular/i18n';
import { type PropKind, propKinds } from '@dotln-angular/scene-engine';

import { propLabels } from '../../facades/scene-labels';
import type {
  GeometryRowView,
  GeometryValue,
  GeometryValueView,
} from '../../models/scene-view-model';

/** An edit to one number of one shape. */
export interface ShapeEdit {
  readonly shape: number;
  readonly change: GeometryValue;
}

/**
 * Each shape can be added, edited and removed from the keyboard.
 */
@Component({
  selector: 'scene-geometry-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './geometry-list.html',
  styleUrl: './geometry-list.scss',
  imports: [TPipe],
})
export class GeometryList {
  protected readonly props = propKinds;
  protected readonly labels = propLabels();
  readonly shapes = input.required<readonly GeometryRowView[]>();
  readonly open = input(false);

  readonly edited = output<ShapeEdit>();
  readonly removed = output<number>();
  readonly wallAdded = output<void>();
  readonly propAdded = output<PropKind>();
  readonly obstacleAdded = output<void>();

  /** Sends a changed number on, or puts back the shape's own when the engine cannot take it. */
  edit(shape: number, entry: GeometryValueView, event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value === '' ? Number.NaN : Number(input.value);
    if (
      Number.isFinite(value) &&
      (entry.name !== 'places' || Number.isInteger(value)) &&
      (entry.min === null || value >= entry.min)
    )
      this.edited.emit({ shape, change: { name: entry.name, value } });
    else input.value = String(entry.value);
  }
}
