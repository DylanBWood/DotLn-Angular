import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output, type Signal } from '@angular/core';

import { TPipe, translateSignal } from '@dotln-angular/i18n';
import { DotlnVisuallyHidden } from '@dotln-angular/ui';

import type { CourseView } from '../../facades/course.facade';
import { knobLabels, sceneLabels } from '../../facades/scene-labels';
import type { Edit, Focus, Knob } from '../../mappers/course-mapper';
import type { SceneTool } from '../../mappers/tool-mapper';

@Component({
  selector: 'scene-knob-deck',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './knob-deck.html',
  styleUrl: './knob-deck.scss',
  imports: [DecimalPipe, DotlnVisuallyHidden, TPipe],
})
export class KnobDeck {
  readonly model = input.required<CourseView>();
  readonly preview = output<Edit>();
  readonly cancelled = output<void>();
  readonly committed = output<Edit>();
  readonly focused = output<Focus>();
  readonly added = output<SceneTool>();
  readonly removed = output<number>();
  readonly moved = output<{ index: number; direction: number }>();
  readonly undo = output<void>();
  readonly redo = output<void>();
  readonly house = output<void>();
  readonly restore = output<void>();
  protected readonly labels: Partial<Record<string, Signal<string>>> = knobLabels();
  protected readonly choices: Partial<Record<string, Signal<string>>> = {
    ...sceneLabels().choices,
    linear: translateSignal('scene.courses.linear'),
    'inverse square': translateSignal('scene.courses.inverseSquare'),
  };
  protected previewCost(knob: Knob, control: HTMLInputElement) {
    if (control.value && control.validity.valid) this.preview.emit(this.edit(knob, control.value));
  }
  protected commitCost(knob: Knob, control: HTMLInputElement) {
    if (!control.value || !control.validity.valid) {
      control.value = String(knob.value);
      this.cancelled.emit();
      return;
    }
    this.committed.emit(this.edit(knob, control.value));
  }
  protected edit(knob: Knob, value: string) {
    return { index: knob.index, name: knob.name, value: Number(value) };
  }
}
