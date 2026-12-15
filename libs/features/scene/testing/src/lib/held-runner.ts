import type { AttemptResult, SceneFrame } from '@dotln-angular/scene-engine';
import { createSimulation, frameOf } from '@dotln-angular/scene-engine';

import type { Answer, AttemptRunner, Request } from '../../../src/lib/models/attempt-runner';

export interface HeldJob {
  readonly request: Request;
  readonly answer: Answer;
}

export class HeldRunner implements AttemptRunner {
  readonly queue: HeldJob[] = [];
  readonly history: Request[] = [];
  readonly capacity: number;

  constructor(capacity = 1) {
    this.capacity = capacity;
  }

  run(request: Request, answer: Answer) {
    this.queue.push({ request, answer });
    this.history.push(request);
  }

  part(job: HeldJob, first: number, length: number) {
    const { request, answer } = job;
    const base = frameOf(createSimulation(request.course.scene));
    const frames = Array.from({ length }, (_, i) => ({ ...base, frameNo: first + i }));
    answer({ key: request.key, first, frames });
  }

  finish(job = this.queue[0], figure: number | null = 10, end = 300) {
    this.queue.splice(this.queue.indexOf(job), 1);
    const { request: r, answer } = job;
    const { key, seed } = r;
    const result: AttemptResult = {
      seed,
      figure,
      tick: end,
      refusal: null,
      parts: [{ key: 'seconds', amount: figure ?? 0, cost: 1 }],
      counts: {
        down: 0,
        arrived: figure === null ? 0 : 20,
        formed: 0,
        moving: 0,
        stalled: 0,
        idle: 0,
        blocked: figure === null ? 20 : 0,
      },
      runners: [],
    };
    if (r.want === 'recording') {
      for (let i = 0; i <= end; i += 120) this.part(job, i, Math.min(120, end - i + 1));
    }
    if (r.want === 'drawing') {
      const frame: SceneFrame = {
        ...frameOf(createSimulation(r.course.scene)),
        frameNo: Math.min(r.tick, end),
      };
      answer({
        key,
        result,
        drawing: {
          frame,
          tick: r.tick,
          paths: { lines: [], contacts: [{ x: seed, y: figure ?? 0 }], downs: [] },
        },
      });
    } else answer({ key, result });
  }

  drain(score: (r: Request) => number | null = () => 10) {
    let count = 0;
    while (this.queue.length) {
      if (++count > 1000) throw new Error('Runner did not empty');
      this.finish(this.queue[0], score(this.queue[0].request));
    }
  }
}
