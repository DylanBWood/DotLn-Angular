import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { TPipe } from '@dotln-angular/i18n';

import type { ShelfEntry } from '../../facades/scene-shelf';

@Component({
  selector: 'scene-demo-shelf',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './demo-shelf.html',
  styleUrl: './demo-shelf.scss',
  imports: [TPipe],
})
export class DemoShelf {
  readonly current = input.required<string>();
  readonly opened = output<string>();
  readonly entries = input.required<readonly ShelfEntry[]>();

  protected open(id: string, shelf: HTMLDetailsElement) {
    this.opened.emit(id);
    shelf.open = false;
    shelf.querySelector('summary')?.focus();
  }
}
