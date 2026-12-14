import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';

import { provideCatalog } from '@dotln-angular/catalog';
import { provideSceneDataAccess, readSceneExport } from '@dotln-angular/scene-data-access';
import type { SceneDefinition } from '@dotln-angular/scene-engine';

import campExport from '../../testing/fixtures/scene-camp.composition.json';
import camp from '../../testing/fixtures/scene-camp.json';
import gauntletExport from '../../testing/fixtures/scene-gauntlet.composition.json';
import gauntlet from '../../testing/fixtures/scene-gauntlet.json';
import numbersExport from '../../testing/fixtures/scene-numbers.composition.json';
import numbers from '../../testing/fixtures/scene-numbers.json';
import twenty from '../../testing/fixtures/scene-twenty.json';
import { animationFrameDriver, SceneClock, SceneClockDriverToken } from '../clock/scene-clock';
import { SceneFacade } from '../facades/scene.facade';
import { SceneLayers } from '../facades/scene-layers';
import {
  SceneDefinitionToken,
  type SceneDemo,
  SceneDemosToken,
  SceneReducedMotionToken,
  SceneSeedSourceToken,
} from '../models/scene-tokens';
import {
  createCanvasRenderer,
  SceneRendererFactoryToken,
} from '../wrappers/scene-canvas/scene-renderer-factory';

export const sceneTwenty = twenty as SceneDefinition;
function sceneDemo(
  definition: SceneDefinition,
  bundle: unknown,
  shelf: SceneDemo['shelf'],
): SceneDemo {
  const composition = readSceneExport(bundle, definition.id);
  if (!composition) throw new Error(`Invalid bundled composition for ${definition.id}`);
  return { definition, composition, shelf };
}

export const sceneDemos: readonly SceneDemo[] = [
  sceneDemo(numbers as SceneDefinition, numbersExport, 'numbers'),
  sceneDemo(gauntlet as SceneDefinition, gauntletExport, 'gauntlet'),
  sceneDemo(camp as SceneDefinition, campExport, 'camp'),
];

export function provideSceneFeature() {
  return [
    ...provideCatalog(),
    ...provideSceneDataAccess(),
    { provide: SceneDefinitionToken, useValue: sceneTwenty },
    { provide: SceneDemosToken, useValue: sceneDemos },
    { provide: SceneClockDriverToken, useFactory: animationFrameDriver },
    { provide: SceneRendererFactoryToken, useValue: createCanvasRenderer },
    {
      provide: SceneReducedMotionToken,
      useFactory: () =>
        inject(DOCUMENT).defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ??
        false,
    },
    { provide: SceneSeedSourceToken, useValue: () => Math.floor(Math.random() * 2 ** 31) },
    SceneClock,
    SceneLayers,
    SceneFacade,
  ];
}
