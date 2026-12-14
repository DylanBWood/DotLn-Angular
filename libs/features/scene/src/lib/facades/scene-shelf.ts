import type { Signal } from '@angular/core';

import { translateSignal } from '@dotln-angular/i18n';
import type { SceneDefinition } from '@dotln-angular/scene-engine';

import type { SceneDemo } from '../models/scene-tokens';

export interface ShelfEntry {
  readonly id: string;
  readonly title: Signal<string>;
  readonly watch: Signal<string>;
  readonly try: Signal<string>;
}

/** Localize the shelf entries registered for this scene page. */
export function sceneShelf(
  home: SceneDefinition,
  demos: readonly SceneDemo[],
): readonly ShelfEntry[] {
  const copy = {
    twenty: {
      title: translateSignal('scene.shelf.twenty'),
      watch: translateSignal('scene.shelf.twentyWatch'),
      try: translateSignal('scene.shelf.twentyTry'),
    },
    camp: {
      title: translateSignal('scene.shelf.camp'),
      watch: translateSignal('scene.shelf.campWatch'),
      try: translateSignal('scene.shelf.campTry'),
    },
    numbers: {
      title: translateSignal('scene.shelf.numbers'),
      watch: translateSignal('scene.shelf.numbersWatch'),
      try: translateSignal('scene.shelf.numbersTry'),
    },
    gauntlet: {
      title: translateSignal('scene.shelf.gauntlet'),
      watch: translateSignal('scene.shelf.gauntletWatch'),
      try: translateSignal('scene.shelf.gauntletTry'),
    },
  };
  return [
    { id: home.id, ...copy.twenty },
    ...demos.map(({ definition, shelf }) => ({ id: definition.id, ...copy[shelf] })),
  ];
}
