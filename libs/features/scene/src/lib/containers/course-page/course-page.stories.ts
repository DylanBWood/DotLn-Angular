import { provideLocationMocks } from '@angular/common/testing';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { provideRouter, RouterOutlet } from '@angular/router';
import { applicationConfig, type Meta, type StoryObj } from '@storybook/angular-vite';

import { provideDotlnI18nTestKit } from '@dotln-angular/i18n/testing';
import { provideSceneStoreTestKit } from '@dotln-angular/scene-data-access/testing';

import en from '../../../../testing/src/lib/scene-en.json';
import { sceneRoutes } from '../../scene.routes';

@Component({
  selector: 'scene-course-story',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <router-outlet />
  `,
  imports: [RouterOutlet],
})
class CourseStory {}

const meta: Meta<CourseStory> = {
  title: 'Scene/courses',
  component: CourseStory,
  decorators: [
    applicationConfig({
      providers: [
        ...provideSceneStoreTestKit().providers,
        ...provideDotlnI18nTestKit({ langs: { en } }).providers,
        provideLocationMocks(),
        provideRouter([
          { path: 'scene', children: sceneRoutes },
          { path: '**', redirectTo: 'scene' },
        ]),
      ],
    }),
  ],
  parameters: { layout: 'fullscreen' },
};
export default meta;
export const Ladder: StoryObj<CourseStory> = {};
