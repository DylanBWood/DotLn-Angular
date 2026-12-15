import { DOCUMENT } from '@angular/common';
import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

/** Let the drawing place text at the size its stylesheet paints, including after a resize. */
@Directive({ selector: '[toolsChartLabelSize]' })
export class ChartLabelSize {
  readonly #size = signal<number | undefined>(undefined);
  readonly size = this.#size.asReadonly();

  constructor() {
    const window = inject(DOCUMENT).defaultView;
    const host = inject<ElementRef<SVGSVGElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    // The component's scoped styles apply only once the host has rendered.
    afterNextRender(() => {
      if (!window) return;
      const style = window.getComputedStyle(host);
      const readSize = () => {
        const size = Number.parseFloat(style.getPropertyValue('--chart-label-size'));
        this.#size.set(size > 0 ? size : undefined);
      };
      readSize();
      const query = style.getPropertyValue('--chart-narrow-query').trim();
      const narrow = query ? window.matchMedia?.(query) : undefined;
      narrow?.addEventListener('change', readSize);
      destroyRef.onDestroy(() => narrow?.removeEventListener('change', readSize));
    });
  }
}
