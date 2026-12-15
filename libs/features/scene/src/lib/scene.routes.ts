import type { Routes } from '@angular/router';

import { CoursePage } from './containers/course-page/course-page';
import { ScenePage } from './containers/scene-page/scene-page';
import { provideSceneFeature } from './providers/provide-scene-feature';

export const sceneRoutes: Routes = [
  {
    path: '',
    providers: [provideSceneFeature()],
    children: [
      {
        path: '',
        component: ScenePage,
        canMatch: [
          (_route, _segments, location) =>
            location.queryParamMap.has('scene') || location.queryParamMap.has('tool'),
        ],
      },
      { path: '', component: CoursePage },
    ],
  },
];
