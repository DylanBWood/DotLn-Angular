import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

import { withPersistedState } from '@dotln-angular/data-access';

import {
  defaultLabelOptions,
  labelBounds,
  type LabelOptions,
} from '../mappers/floating-labels/floating-labels';
import type { SceneLayerId } from '../models/scene-view-model';

interface DisplayState {
  // Until the first explicit choice, Camp opens with characters and the other scenes with arrows.
  readonly figures: boolean | null;
  readonly needs: boolean;
  readonly errands: boolean;
  readonly numbers: boolean;
  readonly health: boolean;
  readonly options: LabelOptions;
  readonly changes: number;
}

function restored(value: unknown): Partial<DisplayState> | undefined {
  if (
    !value ||
    typeof value !== 'object' ||
    !('version' in value) ||
    (value.version !== 1 && value.version !== 2) ||
    !('numbers' in value) ||
    typeof value.numbers !== 'boolean' ||
    !('health' in value) ||
    typeof value.health !== 'boolean' ||
    !('options' in value) ||
    !value.options ||
    typeof value.options !== 'object'
  )
    return undefined;
  const needs = value.version === 1 || ('needs' in value ? value.needs : undefined);
  const errands = value.version === 1 || ('errands' in value ? value.errands : undefined);
  if (typeof needs !== 'boolean' || typeof errands !== 'boolean') return undefined;
  const options = value.options;
  if (
    !('placement' in options) ||
    (options.placement !== 'mixed' &&
      options.placement !== 'overlap' &&
      options.placement !== 'push') ||
    !('size' in options) ||
    typeof options.size !== 'number' ||
    options.size < labelBounds.minSize ||
    options.size > labelBounds.maxSize ||
    !('stay' in options) ||
    typeof options.stay !== 'number' ||
    !Number.isInteger(options.stay) ||
    options.stay < labelBounds.minStay ||
    options.stay > labelBounds.maxStay
  )
    return undefined;
  return {
    figures:
      value.version === 2 && 'figures' in value && typeof value.figures === 'boolean'
        ? value.figures
        : null,
    needs,
    errands,
    numbers: value.numbers,
    health: value.health,
    options: { size: options.size, stay: options.stay, placement: options.placement },
  };
}

/** Display preferences survive reloads independently of a composition's seed and steps. */
export const SceneLayers = signalStore(
  withState<DisplayState>({
    figures: null,
    needs: true,
    errands: true,
    numbers: true,
    health: true,
    options: defaultLabelOptions,
    changes: 0,
  }),
  withPersistedState<DisplayState>({
    key: 'scene.layers',
    select: ({ numbers, health, needs, errands, figures, options }) => ({
      version: 2,
      numbers,
      health,
      needs,
      errands,
      figures,
      options,
    }),
    restore: restored,
    writeOn: ({ changes }) => changes,
  }),
  withComputed(({ numbers, health, needs, errands, figures }) => ({
    enabled: computed(() => {
      const result = new Set<SceneLayerId>();
      if (numbers()) result.add('numbers');
      if (health()) result.add('health');
      if (figures()) result.add('figures');
      if (needs()) result.add('needs');
      if (errands()) result.add('errands');
      return result;
    }),
  })),
  withMethods((store) => ({
    layersFor(sceneId: string): ReadonlySet<SceneLayerId> {
      const layers = store.enabled();
      return store.figures() === null && sceneId === 'camp'
        ? new Set<SceneLayerId>([...layers, 'figures'])
        : layers;
    },
    setLayer(layer: SceneLayerId, shown: boolean) {
      if (store[layer]() !== shown)
        patchState(store, { [layer]: shown, changes: store.changes() + 1 });
    },
    changeOptions(change: Partial<LabelOptions>) {
      const options = { ...store.options(), ...change };
      const checked = restored({
        version: 2,
        needs: store.needs(),
        errands: store.errands(),
        options,
        numbers: store.numbers(),
        health: store.health(),
      });
      if (checked) patchState(store, { options, changes: store.changes() + 1 });
    },
  })),
);
