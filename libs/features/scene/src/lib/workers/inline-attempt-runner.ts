import { runAttempt, type SceneFrame, type Vec2 } from '@dotln-angular/scene-engine';

import type { Answer, AttemptRunner, Drawing, Request } from '../models/attempt-runner';

function draw({ course, seed, cards, tick }: Request & { tick: number }) {
  const contacts: Vec2[] = [];
  const downs: Vec2[] = [];
  const lines = course.runners.map((id) => ({
    id,
    points: new Float32Array(2 * (course.limit + 1)),
    index: course.scene.units.findIndex((u) => u.id === id),
    length: 0,
  }));
  let selected: SceneFrame | undefined;
  let last: () => SceneFrame = () => {
    throw new Error('An attempt needs an initial frame');
  };
  const result = runAttempt(course, cards, seed, undefined, {
    touch: (point) => contacts.push(point),
    sample(state, frame) {
      last = frame;
      if (state.tick === tick) selected = frame();
      for (const line of lines) {
        if (line.index < 0) continue;
        const unit = state.units[line.index];
        line.points[line.length++] = unit.position.x;
        line.points[line.length++] = unit.position.y;
        if (unit.down) {
          downs.push(unit.position);
          // A downed runner's path ends at the first tick it is down.
          line.index = -1;
        }
      }
    },
  });
  const drawing: Drawing = {
    tick,
    frame: selected ?? last(),
    paths: {
      lines: lines.map(({ id, length, points }) => ({ id, points: points.slice(0, length) })),
      contacts,
      downs,
    },
  };
  return { result, drawing };
}

/** Both transports have one implementation of the wire contract. */
export function answerAttempt(request: Request, answer: Answer) {
  const { key, course, seed, cards } = request;
  if (request.want === 'drawing') {
    answer({ key, ...draw(request) });
    return;
  }
  let frames: SceneFrame[] = [];
  function flush() {
    if (frames.length) answer({ key, first: frames[0].frameNo, frames });
    frames = [];
  }
  const observer =
    request.want === 'recording'
      ? {
          sample(_: unknown, frame: () => SceneFrame) {
            frames.push(frame());
            if (frames.length === 120) flush();
          },
        }
      : undefined;
  const result = runAttempt(course, cards, seed, undefined, observer);
  flush();
  answer({ key, result });
}

export const inlineAttemptRunner: AttemptRunner = {
  capacity: 1,
  run(request, answer) {
    queueMicrotask(() => answerAttempt(request, answer));
  },
};

/** Give the browser a turn between attempts even when it has no worker pool. */
export const browserFallbackRunner: AttemptRunner = {
  capacity: 1,
  run(request, answer) {
    setTimeout(() => inlineAttemptRunner.run(request, answer), 0);
  },
};
