import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { TPipe } from '@dotln-angular/i18n';

import type { CourseView } from '../../facades/course.facade';

@Component({
  selector: 'scene-course-ladder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './course-ladder.html',
  styleUrl: './course-ladder.scss',
  imports: [DecimalPipe, TPipe],
})
export class CourseLadder {
  readonly model = input.required<CourseView>();
  readonly roll = output<void>();
  readonly chosen = output<string>();
}
