import type { AttemptResult, Course, SceneFrame, Setup } from '@dotln-angular/scene-engine';

import {
  type Attempt,
  attempt,
  type AttemptRunner,
  courseKey,
  type Drawing,
  type Reply,
  type Request,
} from '../models/attempt-runner';

interface Kept {
  readonly course: string;
  readonly requests: readonly Request[];
  readonly complete?: (results: AttemptResult[]) => void;
}

export const memoBounds = { results: 4096, drawings: 16, recordings: 2 };

export const starts = (course: Course, cards: Setup) =>
  course.seeds.map((seed) => attempt(course, cards, seed));
const drawingKey = (key: string, tick: number) => key + '@' + tick;
const requestKey = (r: Request) =>
  r.want === 'drawing' ? drawingKey(r.key, r.tick) : r.key + '/' + r.want;

// Reserve a position when work starts. A slow reply fills that position,
// so finishing late cannot put an old request ahead of a recent hit.
function touch<T>(map: Map<string, T | undefined>, key: string) {
  if (!map.has(key)) return;
  const value = map.get(key);
  map.delete(key);
  map.set(key, value);
}

function trim<T>(
  map: Map<string, T | undefined>,
  limit: number,
  keep: ReadonlySet<string>,
  pending?: ReadonlySet<string>,
) {
  if (map.size <= limit) return;
  let count = map.size;
  for (const value of map.values()) if (value === undefined) count--;
  for (const [key, value] of map) {
    if (count <= limit) break;
    if (value !== undefined && !keep.has(key)) {
      // A second tick of this attempt can still fill its original position.
      if (pending?.has(key)) map.set(key, undefined);
      else map.delete(key);
      count--;
    }
  }
}

/** The three lanes describe current demand. Work already with a runner always answers. */
export class AttemptLedger {
  readonly #runner: AttemptRunner;
  readonly #changed: () => void;
  readonly #bounds: typeof memoBounds;
  readonly #results = new Map<string, AttemptResult | undefined>();
  readonly #drawings = new Map<string, Drawing | undefined>();
  readonly #recordings = new Map<string, SceneFrame[]>();
  readonly #complete = new Set<string>();
  readonly #running = new Map<string, Request>();
  #shown: readonly Request[] = [];
  #curve: readonly Request[] = [];
  #kept: Kept[] = [];
  #course = '';
  #turn = 0;
  #busy = false;
  #closed = false;
  #ghost?: string;
  #visible = {
    results: new Set<string>(),
    drawings: new Set<string>(),
    recordings: new Set<string>(),
  };

  constructor(runner: AttemptRunner, changed: () => void, bounds: Partial<typeof memoBounds> = {}) {
    this.#runner = runner;
    this.#changed = changed;
    this.#bounds = { ...memoBounds, ...bounds };
  }

  close() {
    this.#closed = true;
  }
  drawingStarted({ key }: Attempt, tick: number) {
    return this.#running.has(drawingKey(key, tick));
  }
  result({ key }: Attempt) {
    return this.#results.get(key);
  }
  drawing({ key }: Attempt, tick: number) {
    return this.#drawings.get(drawingKey(key, tick));
  }
  drawingTick(a: Attempt, tick: number) {
    if (this.drawing(a, tick)) return tick;
    const end = this.result(a)?.tick ?? Infinity;
    if (this.recording(a)?.[Math.min(tick, end)]) {
      // The path covers the whole attempt. Any retained drawing supplies it.
      for (const [key, drawing] of this.#drawings) {
        if (drawing && key === drawingKey(a.key, drawing.tick)) return drawing.tick;
      }
    }
    return tick;
  }
  recording({ key }: Attempt) {
    return this.#recordings.get(key);
  }
  get pending() {
    return this.#kept.length;
  }

  protect(shown: Attempt, tick: number, ghost: Attempt) {
    this.#ghost = ghost.key;
    this.#visible = {
      results: new Set([ghost.key, ...starts(shown.course, shown.cards).map((r) => r.key)]),
      drawings: new Set([drawingKey(shown.key, tick)]),
      recordings: new Set([shown.key, ghost.key]),
    };
  }

  #touch(requests: readonly Request[]) {
    for (const r of requests) {
      touch(this.#results, r.key);
      if (r.want === 'drawing') touch(this.#drawings, drawingKey(r.key, r.tick));
    }
  }

  show(course: string, requests: readonly Request[]) {
    this.#touch(requests);
    this.#course = requests.length ? courseKey(requests[0].course) : course;
    this.#shown = requests;
    this.#pump();
  }

  curve(samples: readonly Attempt[]) {
    this.#curve = samples.map((r) => ({ ...r, want: 'result' }));
    this.#touch(this.#curve);
    this.#pump();
  }

  keep(requests: readonly Request[], complete?: Kept['complete']) {
    if (!requests.length) return;
    this.#touch(requests);
    if (requests[0].want === 'recording') {
      // A ghost is wanted only for the currently selected start.
      this.#kept = this.#kept.filter((k) => k.requests[0].want !== 'recording');
    }
    this.#kept.push({ course: courseKey(requests[0].course), requests, complete });
    this.#pump();
  }

  #satisfied(r: Request) {
    switch (r.want) {
      case 'recording':
        return this.#complete.has(r.key);
      case 'drawing':
        return this.drawing(r, r.tick) !== undefined;
      case 'result':
        return this.result(r) !== undefined;
    }
  }

  readonly #waiting = (r: Request) => {
    if (this.#running.has(requestKey(r)) || this.#satisfied(r)) return false;
    if (r.want === 'result')
      for (const busy of this.#running.values()) if (busy.key === r.key) return false;
    return true;
  };

  #next() {
    for (let i = 0; i < 3; i++) {
      const lane = this.#turn;
      this.#turn = (lane + 1) % 3;
      if (lane === 1) {
        for (const local of [true, false]) {
          for (const group of this.#kept) {
            if ((group.course === this.#course) !== local) continue;
            const request = group.requests.find(this.#waiting);
            if (request) return request;
          }
        }
      } else {
        const request = (lane === 0 ? this.#shown : this.#curve).find(this.#waiting);
        if (request) return request;
      }
    }
    return undefined;
  }

  // A later edit can finish first. Compare committed decks in order within their course.
  #settle() {
    const blocked = new Set<string>();
    const ready: Kept[] = [];
    this.#kept = this.#kept.filter((group) => {
      if (
        (group.complete && blocked.has(group.course)) ||
        !group.requests.every((r) => this.#satisfied(r))
      ) {
        if (group.complete) blocked.add(group.course);
        return true;
      }
      ready.push(group);
      return false;
    });
    for (const group of ready)
      group.complete?.(group.requests.flatMap((r) => this.result(r) ?? []));
    return ready.length > 0;
  }

  #pump() {
    if (this.#busy || this.#closed) return;
    this.#busy = true;
    try {
      while (this.#settle()) {
        // Confirmation may have enqueued an already recorded ghost.
      }
      while (this.#running.size < this.#runner.capacity) {
        const r = this.#next();
        if (!r) break;
        this.#running.set(requestKey(r), r);
        if (!this.#results.has(r.key)) this.#results.set(r.key, undefined);
        if (r.want === 'drawing') this.#drawings.set(drawingKey(r.key, r.tick), undefined);
        this.#runner.run(r, (reply) => this.#receive(r, reply));
      }
    } finally {
      this.#busy = false;
    }
  }

  #receive(r: Request, reply: Reply) {
    if (this.#closed) return;
    const { key } = reply;
    if ('frames' in reply) {
      // Finish abandoned recordings without accumulating every superseded movie.
      if (!this.#recordingKeys().has(key)) return;
      const frames = this.#recordings.get(key) ?? [];
      if (reply.first > frames.length) return;
      frames.splice(reply.first, reply.frames.length, ...reply.frames);
      this.#recordings.set(key, frames);
    } else {
      this.#running.delete(requestKey(r));
      this.#results.set(key, reply.result);
      if (reply.drawing) this.#drawings.set(drawingKey(key, reply.drawing.tick), reply.drawing);
      if (r.want === 'recording' && this.#recordings.get(key)?.length === reply.result.tick + 1)
        this.#complete.add(key);
    }
    // Let a newly complete pair replace the old board before evicting either drawing.
    this.#changed();
    this.#pump();
    this.#trim();
  }

  #recordingKeys() {
    const demand = this.#shown.find((r) => r.want === 'recording');
    if (!demand) return this.#visible.recordings;
    return new Set([demand.key, ...(this.#ghost ? [this.#ghost] : [])]);
  }

  #trim() {
    const results = new Set(this.#visible.results);
    const recordings = this.#recordingKeys();
    for (const group of this.#kept)
      for (const r of group.requests) if (r.want === 'result') results.add(r.key);
    // Under a deliberately tiny test bound the active curve can exceed the whole cache.
    if (this.#curve.length <= this.#bounds.results) for (const r of this.#curve) results.add(r.key);
    for (const r of this.#shown) if (r.want === 'result') results.add(r.key);
    const pending = new Set([...this.#running.values()].map((r) => r.key));
    trim(this.#results, this.#bounds.results, results, pending);
    trim(this.#drawings, this.#bounds.drawings, this.#visible.drawings);
    trim(this.#recordings, this.#bounds.recordings, recordings);
    for (const key of this.#complete) if (!this.#recordings.has(key)) this.#complete.delete(key);
  }
}
