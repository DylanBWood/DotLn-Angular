import type { Answer, AttemptRunner, Reply, Request } from '../models/attempt-runner';
import { inlineAttemptRunner } from './inline-attempt-runner';

type Job = { request: Request; answer: Answer };

export function workerAttemptRunner(
  count: number,
  create = () => new Worker(new URL('./attempt.worker', import.meta.url), { type: 'module' }),
  fallback: AttemptRunner = inlineAttemptRunner,
): AttemptRunner {
  const workers = new Map<Worker, Job | null>();
  const waiting: Job[] = [];
  let active = true;
  function assign(worker: Worker) {
    const job = waiting.shift();
    workers.set(worker, job ?? null);
    if (job)
      try {
        worker.postMessage(job.request);
      } catch {
        recover();
      }
  }
  function stop() {
    active = false;
    for (const worker of workers.keys()) worker.terminate();
    workers.clear();
    waiting.length = 0;
  }
  function recover() {
    if (!active) return;
    const jobs = [...workers.values(), ...waiting];
    stop();
    for (const job of jobs) if (job) fallback.run(job.request, job.answer);
  }
  try {
    for (let i = 0; i < count; i++) {
      const worker = create();
      workers.set(worker, null);
      worker.onmessage = ({ data }: MessageEvent<Reply>) => {
        const job = workers.get(worker);
        if (!job || job.request.key !== data.key) return;
        if ('result' in data) assign(worker);
        job.answer(data);
      };
      worker.onerror = (event) => {
        event.preventDefault();
        recover();
      };
      worker.onmessageerror = recover;
    }
  } catch {
    recover();
  }
  return {
    get capacity() {
      return workers.size || fallback.capacity;
    },
    run(request, answer) {
      if (!active) return fallback.run(request, answer);
      // The previous page can still have attempts in flight when a new one opens.
      waiting.push({ request, answer });
      const worker = [...workers.keys()].find((w) => !workers.get(w));
      if (worker) assign(worker);
    },
    destroy: stop,
  };
}
