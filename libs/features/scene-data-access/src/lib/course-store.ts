import { signalStore, withMethods, withState } from '@ngrx/signals';
import { on, withReducer } from '@ngrx/signals/events';

import { withPersistedState } from '@dotln-angular/data-access';
import { scenePageEvents } from '@dotln-angular/events';

import { restoredCourses, type StoredCourses } from './stored-course';

interface State extends StoredCourses {
  readonly changes: number;
  readonly unreadable: boolean;
  readonly unwritable: boolean;
}

export const CourseStore = signalStore(
  withState<State>({
    last: null,
    ladder: [],
    rolls: [],
    changes: 0,
    unreadable: false,
    unwritable: false,
  }),
  withPersistedState<State>({
    key: 'scene.courses',
    select: ({ last, ladder, rolls }) => ({ version: 1, last, ladder, rolls }),
    restore: restoredCourses,
    unreadable: () => ({ unreadable: true }),
    unwritable: () => ({ unwritable: true }),
    writeOn: ({ changes, unreadable }) => (unreadable ? 0 : changes),
    protectExternalChanges: true,
  }),
  withMethods(({ rolls, ladder }) => ({
    read: (id: string, rolled = false) =>
      (rolled ? rolls() : ladder()).find((entry) => entry.id === id),
  })),
  withReducer<State>(
    on(scenePageEvents.deckCommitted, ({ payload: { id, rolled, deck } }, state) => {
      const records = rolled ? state.rolls : state.ladder;
      const best = records.find((row) => row.id === id)?.best ?? null;
      const next = [{ id, deck, best }, ...records.filter((c) => c.id !== id)];
      return {
        ...(rolled ? { rolls: next.slice(0, 20) } : { ladder: next, last: id }),
        changes: state.changes + 1,
      };
    }),
    on(scenePageEvents.bestChanged, ({ payload: { id, rolled, best } }, state) => {
      // A late answer neither resurrects an evicted roll nor moves it to the front.
      const records = rolled ? state.rolls : state.ladder;
      if (!records.some((c) => c.id === id)) return {};
      const next = records.map((c) => (c.id === id ? { ...c, best } : c));
      return { ...(rolled ? { rolls: next } : { ladder: next }), changes: state.changes + 1 };
    }),
  ),
);
