import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'scene-runner-paths-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stage">
      <div class="watch">
        <div class="score"><ng-content select="[board-slot]" /></div>
        <div class="field"><ng-content select="[field-slot]" /></div>
      </div>
      <div class="time"><ng-content select="[transport-slot]" /></div>
    </div>
    <ng-content select="[deck-slot]" />
  `,
  styleUrl: './runner-paths-layout.scss',
})
export class RunnerPathsLayout {}
