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
    value.version !== 1 ||
    !('numbers' in value) ||
    typeof value.numbers !== 'boolean' ||
    !('health' in value) ||
    typeof value.health !== 'boolean' ||
    !('options' in value) ||
    !value.options ||
    typeof value.options !== 'object'
  )
    return undefined;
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
    numbers: value.numbers,
    health: value.health,
    options: { size: options.size, stay: options.stay, placement: options.placement },
  };
}

/** Display preferences survive reloads independently of a composition's seed and steps. */
export const SceneLayers = signalStore(
  withState<DisplayState>({
    numbers: true,
    health: true,
    options: defaultLabelOptions,
    changes: 0,
  }),
  withPersistedState<DisplayState>({
    key: 'scene.layers',
    select: ({ numbers, health, options }) => ({ version: 1, numbers, health, options }),
    restore: restored,
    writeOn: ({ changes }) => changes,
  }),
  withComputed(({ numbers, health }) => ({
    enabled: computed(() => {
      const result = new Set<SceneLayerId>();
      if (numbers()) result.add('numbers');
      if (health()) result.add('health');
      return result;
    }),
  })),
  withMethods((store) => ({
    setLayer(layer: SceneLayerId, shown: boolean) {
      if (store[layer]() !== shown)
        patchState(store, { [layer]: shown, changes: store.changes() + 1 });
    },
    changeOptions(change: Partial<LabelOptions>) {
      const options = { ...store.options(), ...change };
      const checked = restored({
        version: 1,
        options,
        numbers: store.numbers(),
        health: store.health(),
      });
      if (checked) patchState(store, { options, changes: store.changes() + 1 });
    },
  })),
);
