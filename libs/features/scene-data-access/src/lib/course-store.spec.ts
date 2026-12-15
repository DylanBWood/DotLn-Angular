import { TestBed } from '@angular/core/testing';
import { Dispatcher } from '@ngrx/signals/events';

import { scenePageEvents } from '@dotln-angular/events';
import type { Setup } from '@dotln-angular/scene-engine';

import { provideCourseStoreTestKit } from '../../testing/src';
import { CourseStore } from './course-store';

const key = 'dotln-angular.scene.courses';
const deck = (n: number) => [{ toolId: 'test', kind: 'steer.blend', params: { weight: n }, at: 0 }];
function setUp(value?: unknown) {
  const kit = provideCourseStoreTestKit();
  if (value !== undefined) kit.values.set(key, JSON.stringify(value));
  TestBed.configureTestingModule({ providers: [...kit.providers] });
  const dispatcher = TestBed.inject(Dispatcher);
  const state = TestBed.inject(CourseStore);
  const store = {
    ...state,
    commit: (id: string, rolled: boolean, deck: Setup) =>
      dispatcher.dispatch(scenePageEvents.deckCommitted({ id, rolled, deck })),
    best: (id: string, rolled: boolean, best: { cards: Setup; figure: number }) =>
      dispatcher.dispatch(scenePageEvents.bestChanged({ id, rolled, best })),
  };
  return { store, values: kit.values };
}

it('leaves an unknown version unread and opens empty', () => {
  const old = {
    version: 2,
    last: 'one',
    ladder: [{ id: 'one', deck: deck(1), best: null }],
    rolls: [],
  };
  const { store, values } = setUp(old);
  expect(store.last()).toBeNull();
  expect(store.ladder()).toEqual([]);
  store.commit('one', false, deck(2));
  store.best('one', false, { cards: deck(2), figure: 5 });
  expect(store.read('one')?.best?.figure).toBe(5);
  expect(values.get(key)).toBe(JSON.stringify(old));
});

it('ignores malformed entries', () => {
  const { store } = setUp({
    version: 1,
    last: 'one',
    ladder: [{ id: 'one', deck: [{}], best: null }],
    rolls: [],
  });
  expect(store.unreadable()).toBe(true);
  expect(store.read('one')).toBeUndefined();
});

it('persists each commit, separately from a best that answers later', () => {
  const { store, values } = setUp();
  store.commit('one', false, deck(1));
  store.commit('one', false, deck(2));
  store.best('one', false, { cards: deck(1), figure: 7 });
  const saved = JSON.parse(values.get(key) ?? 'null');
  expect(saved).toEqual({
    version: 1,
    last: 'one',
    ladder: [{ id: 'one', deck: deck(2), best: { cards: deck(1), figure: 7 } }],
    rolls: [],
  });
  TestBed.resetTestingModule();
  expect(setUp(saved).store.read('one')).toEqual(saved.ladder[0]);
});

it('keeps a stale tab in memory when a newer record is already on disk', () => {
  const { store, values } = setUp();
  store.commit('one', false, deck(1));
  const newer = JSON.stringify({
    version: 1,
    last: 'two',
    ladder: [{ id: 'two', deck: deck(3), best: null }],
    rolls: [],
  });
  values.set(key, newer);
  store.best('one', false, { cards: deck(1), figure: 7 });
  store.commit('one', false, deck(2));
  expect(values.get(key)).toBe(newer);
  expect(store.unwritable()).toBe(true);
  expect(store.read('one')?.deck).toEqual(deck(2));
});

it('keeps twenty rolls with deck and best together, in visit order', () => {
  const { store, values } = setUp();
  store.commit('a', false, []);
  for (let i = 1; i <= 21; i++) {
    store.commit(String(i), true, deck(i));
    store.best(String(i), true, { cards: deck(i), figure: i });
  }
  store.best('1', true, { cards: deck(1), figure: 1 });
  expect(store.last()).toBe('a');
  expect(store.rolls()).toHaveLength(20);
  expect(store.read('1', true)).toBeUndefined();
  expect(store.read('2', true)).toMatchObject({
    deck: deck(2),
    best: { cards: deck(2), figure: 2 },
  });
  expect(JSON.parse(values.get(key) ?? 'null').rolls).toEqual(store.rolls());
});
