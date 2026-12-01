import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { TPipe } from '@dotln-angular/i18n';

import { labelBounds, type LabelOptions } from '../../mappers/floating-labels/floating-labels';
import type { SceneLayerId } from '../../models/scene-view-model';

@Component({
  selector: 'scene-layer-switches',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './layer-switches.html',
  styleUrl: './layer-switches.scss',
  imports: [TPipe],
})
export class LayerSwitches {
  readonly enabled = input.required<ReadonlySet<SceneLayerId>>();
  readonly options = input.required<LabelOptions>();
  readonly toggled = output<{ layer: SceneLayerId; shown: boolean }>();
  readonly edited = output<Partial<LabelOptions>>();
  protected readonly bounds = labelBounds;
}
