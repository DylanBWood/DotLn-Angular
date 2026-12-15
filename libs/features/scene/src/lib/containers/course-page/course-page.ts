import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { BasePaths } from '@dotln-angular/core';
import { TPipe } from '@dotln-angular/i18n';
import { DotlnVisuallyHidden } from '@dotln-angular/ui';

import { AttemptTransport } from '../../composites/attempt-transport/attempt-transport';
import { CourseLadder } from '../../composites/course-ladder/course-ladder';
import { FigureBoard } from '../../composites/figure-board/figure-board';
import { KnobDeck } from '../../composites/knob-deck/knob-deck';
import { LayerSwitches } from '../../composites/layer-switches/layer-switches';
import { RunnerList } from '../../composites/runner-list/runner-list';
import { CourseFacade } from '../../facades/course.facade';
import { RunnerPathsLayout } from '../../layouts/course-layout/runner-paths-layout';
import { SceneCanvas } from '../../wrappers/scene-canvas/scene-canvas';

@Component({
  selector: 'scene-course-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './course-page.html',
  styleUrl: './course-page.scss',
  host: { 'data-skin': 'field', 'data-full-bleed': '' },
  providers: [CourseFacade],
  imports: [
    AttemptTransport,
    CourseLadder,
    DotlnVisuallyHidden,
    FigureBoard,
    KnobDeck,
    LayerSwitches,
    RouterLink,
    RunnerList,
    SceneCanvas,
    RunnerPathsLayout,
    TPipe,
  ],
})
export class CoursePage {
  protected readonly facade = inject(CourseFacade);
  protected readonly route = ['/', BasePaths.Scene];
  readonly #router = inject(Router);
  constructor() {
    inject(ActivatedRoute)
      .queryParamMap.pipe(takeUntilDestroyed())
      .subscribe((p) => this.facade.open(p.get('course'), p.get('roll')));
  }
  choose(course: string) {
    void this.#router.navigate(this.route, { queryParams: { course } });
  }
}
