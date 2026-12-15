import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { TPipe } from '@dotln-angular/i18n';

import type { CourseView } from '../../facades/course.facade';

@Component({
  selector: 'scene-attempt-transport',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './attempt-transport.html',
  styleUrl: './attempt-transport.scss',
  imports: [DecimalPipe, TPipe],
})
export class AttemptTransport {
  readonly model = input.required<CourseView>();
  readonly played = output<void>();
  readonly scrubbed = output<number>();
  readonly raced = output<void>();
}
