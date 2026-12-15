import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { TPipe } from '@dotln-angular/i18n';
import type { AttemptResult, SceneFrame } from '@dotln-angular/scene-engine';

import { sceneLabels } from '../../facades/scene-labels';
import { mapFrameToRows } from '../../mappers/frame-mapper';

@Component({
  selector: 'scene-runner-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './runner-list.html',
  styleUrl: './runner-list.scss',
  imports: [TPipe],
})
export class RunnerList {
  readonly result = input.required<AttemptResult>();
  readonly frame = input<SceneFrame>();
  protected readonly current = computed(() => {
    const frame = this.frame();
    return new Map(frame ? mapFrameToRows(frame, []).map((row) => [row.id, row] as const) : []);
  });
  protected readonly activities = sceneLabels().activities;
}
