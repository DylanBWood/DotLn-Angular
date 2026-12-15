import { InjectionToken } from '@angular/core';

import type { Composition, SceneDefinition } from '@dotln-angular/scene-engine';

import type { Ladder } from '../courses/ladder';
import type { AttemptRunner } from './attempt-runner';

export const SceneAttemptRunnerToken = new InjectionToken<AttemptRunner>(
  'dotln-angular.features.scene.attempt-runner',
);
export const SceneLadderToken = new InjectionToken<Ladder>('dotln-angular.features.scene.ladder');

export interface SceneDemo {
  readonly definition: SceneDefinition;
  readonly composition: Composition;
  readonly shelf: 'numbers' | 'gauntlet' | 'camp';
}
export const SceneDemosToken = new InjectionToken<readonly SceneDemo[]>(
  'dotln-angular.features.scene.demos',
);

export const SceneDefinitionToken = new InjectionToken<SceneDefinition>(
  'dotln-angular.features.scene.definition',
);

/** Whether the viewer asked for reduced motion: then nothing starts moving on its own. */
export const SceneReducedMotionToken = new InjectionToken<boolean>(
  'dotln-angular.features.scene.reduced-motion',
);

/** Where the feel toggle's fresh seeds come from. */
export const SceneSeedSourceToken = new InjectionToken<() => number>(
  'dotln-angular.features.scene.seed-source',
);
