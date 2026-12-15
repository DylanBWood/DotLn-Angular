import { runAttempt, type SceneFrame } from '@dotln-angular/scene-engine';

import file from '../../testing/fixtures/scene-courses.json';
import { ladderOf } from '../courses/ladder';
import { attempt, type AttemptRunner, type Reply, type Request } from '../models/attempt-runner';
import { answerAttempt, browserFallbackRunner, inlineAttemptRunner } from './inline-attempt-runner';
import { workerAttemptRunner } from './worker-attempt-runner';

const course = { ...ladderOf(file).courses[0], limit: 255 };
const subject = attempt(course, course.house.cards, 1);
const request: Request = { ...subject, want: 'result' };

class TestWorker {
  onmessage?: (event: { data: Reply }) => void;
  onerror?: (event: Event) => void;
  job?: Request;
  terminated = false;
  postMessage(job: Request) {
    this.job = job;
  }
  answer() {
    const job = this.job;
    if (job) answerAttempt(job, (data) => this.onmessage?.({ data }));
  }
  terminate() {
    this.terminated = true;
  }
}

function replies(runner: AttemptRunner, r: Request) {
  const answers: Reply[] = [];
  runner.run(r, (reply) => answers.push(reply));
  return answers;
}

it('yields to the browser before a failed pool takes an inline attempt', async () => {
  const runner = workerAttemptRunner(
    1,
    () => {
      throw new Error('No workers');
    },
    browserFallbackRunner,
  );
  const answers = replies(runner, request);
  await Promise.resolve();
  expect(answers).toHaveLength(0);
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(answers).toHaveLength(1);
  expect(answers[0].key).toBe(request.key);
});

it.each(['inline', 'worker'])(
  'hands over every frame, its key and its tick in bounded parts via %s',
  async (transport) => {
    const worker = new TestWorker();
    const runner =
      transport === 'inline'
        ? inlineAttemptRunner
        : workerAttemptRunner(1, () => worker as unknown as Worker);
    const run = async (r: Request) => {
      const answers = replies(runner, r);
      expect(answers).toHaveLength(0);
      if (transport === 'worker') worker.answer();
      await Promise.resolve();
      expect(answers.every((a) => a.key === r.key)).toBe(true);
      return answers;
    };
    const frames: SceneFrame[] = [];
    const result = runAttempt(course, subject.cards, subject.seed, undefined, {
      sample: (_, frame) => frames.push(frame()),
    });
    const parts = await run({ ...subject, want: 'recording' });
    expect(parts.at(-1)).toEqual({ key: subject.key, result });
    expect(parts.flatMap((p) => ('frames' in p ? [[p.first, p.frames.length]] : []))).toEqual([
      [0, 120],
      [120, 120],
      [240, 16],
    ]);
    const recording = parts.flatMap((p) => ('frames' in p ? p.frames : []));
    expect(recording).toHaveLength(frames.length);
    for (const [i, f] of frames.entries()) expect(recording[i]).toEqual(f);
    for (const tick of [137, 400]) {
      const [reply] = await run({ ...subject, want: 'drawing', tick });
      expect('drawing' in reply && reply.drawing?.frame).toEqual(
        frames[Math.min(tick, result.tick)],
      );
      expect('drawing' in reply && reply.drawing?.tick).toBe(tick);
    }
  },
  20000,
);

it('falls back for the visit when construction throws', async () => {
  const runner = workerAttemptRunner(2, () => {
    throw new Error('unavailable');
  });
  const answers = replies(runner, request);
  await Promise.resolve();
  expect(answers).toEqual([
    { key: subject.key, result: runAttempt(course, subject.cards, subject.seed) },
  ]);
});

it('queues a returning page behind a slow worker without starting inline work', async () => {
  const worker = new TestWorker();
  const runner = workerAttemptRunner(1, () => worker as unknown as Worker);
  const old = replies(runner, request);
  const next = replies(runner, { ...attempt(course, [], 2), want: 'result' });
  await Promise.resolve();
  expect([old, next]).toEqual([[], []]);
  worker.answer();
  expect(old).toHaveLength(1);
  expect(next).toHaveLength(0);
  expect(worker.job?.seed).toBe(2);
  worker.answer();
  expect(next).toHaveLength(1);
});

it('waits for slow workers and replays every held request on a worker error', async () => {
  const pool = [new TestWorker(), new TestWorker()];
  let count = 0;
  const runner = workerAttemptRunner(2, () => pool[count++] as unknown as Worker);
  const a = replies(runner, request);
  const b = replies(runner, { ...attempt(course, [], 2), want: 'drawing', tick: 3 });
  const waiting = replies(runner, request);
  await Promise.resolve();
  expect([a, b, waiting]).toEqual([[], [], []]);
  pool[0].onerror?.(new Event('error'));
  await Promise.resolve();
  expect(a).toHaveLength(1);
  expect(b).toHaveLength(1);
  expect(waiting).toEqual(a);
  expect(pool.every((w) => w.terminated)).toBe(true);
  const later = replies(runner, request);
  await Promise.resolve();
  expect(later).toEqual(a);
});
