import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  type Signal,
} from '@angular/core';

import { TPipe, translateSignal } from '@dotln-angular/i18n';
import type { AttemptResult, UnitActivity } from '@dotln-angular/scene-engine';

import type { CourseView } from '../../facades/course.facade';
import { knobLabels, sceneLabels } from '../../facades/scene-labels';

@Component({
  selector: 'scene-figure-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './figure-board.html',
  styleUrl: './figure-board.scss',
  imports: [DecimalPipe, TPipe],
})
export class FigureBoard {
  readonly model = input.required<CourseView>();
  readonly chosen = output<number>();
  protected readonly knobs: Partial<Record<string, Signal<string>>> = knobLabels();
  protected readonly parts: Record<string, Signal<string>> = {
    seconds: translateSignal('scene.courses.parts.seconds'),
    touches: translateSignal('scene.courses.parts.touches'),
    down: translateSignal('scene.courses.parts.down'),
  };
  protected readonly activities = sceneLabels().activities;
  protected readonly delta = computed(() => {
    const { field, entry } = this.model(),
      score = field?.judgment.figure;
    return score == null || entry.confirmed === null ? null : score - entry.confirmed;
  });
  protected readonly next = computed(() => this.model().entry.marks.find((mark) => !mark.earned));
  protected states(result: AttemptResult) {
    return (Object.keys(result.counts) as UnitActivity[]).filter((key) => result.counts[key] > 0);
  }
}
