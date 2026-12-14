import type { Provider } from '@angular/core';
import { applicationConfig, type Meta, type StoryObj } from '@storybook/angular-vite';

import { provideCatalog } from '@dotln-angular/catalog';

import { provideSceneFacadeTestKit } from '../../../../testing/src';
import { SceneReducedMotionToken } from '../../models/scene-tokens';
import {
  createCanvasRenderer,
  SceneRendererFactoryToken,
} from '../../wrappers/scene-canvas/scene-renderer-factory';
import { ScenePage } from './scene-page';

// The bundled catalog and the real painter, over the kit's still clock and fake storage.
const providers = (...extra: readonly Provider[]) => [
  ...provideSceneFacadeTestKit().providers,
  ...provideCatalog(),
  { provide: SceneRendererFactoryToken, useValue: createCanvasRenderer },
  ...extra,
];

const meta: Meta<ScenePage> = {
  title: 'Scene/page',
  component: ScenePage,
  decorators: [applicationConfig({ providers: providers() })],
  parameters: { layout: 'fullscreen' },
};
export default meta;
export const Twenty: StoryObj<ScenePage> = {};
export const ReducedMotion: StoryObj<ScenePage> = {
  decorators: [
    applicationConfig({
      providers: providers({ provide: SceneReducedMotionToken, useValue: true }),
    }),
  ],
};
export const ChromeColumn: StoryObj<ScenePage> = {};
const demo = (id: 'numbers' | 'camp'): StoryObj<ScenePage> => ({
  play: async ({ canvasElement }) => {
    const shelf = canvasElement.querySelector('scene-demo-shelf');
    shelf?.querySelector('summary')?.click();
    const button = shelf?.querySelector<HTMLButtonElement>(`[data-scene-id="${id}"]`);
    if (!button) throw new Error(`The ${id} shelf entry is missing.`);
    button.click();
    // The story clock is still. Take the first tick so the camp is furnished.
    if (id === 'camp')
      canvasElement.querySelector<HTMLButtonElement>('[data-transport="step"] button')?.click();
  },
});
export const Numbers = demo('numbers');
export const Camp = demo('camp');
