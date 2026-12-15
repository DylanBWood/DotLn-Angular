import type { Request } from '../models/attempt-runner';
import { answerAttempt } from './inline-attempt-runner';

addEventListener('message', ({ data }: MessageEvent<Request>) => {
  answerAttempt(data, (reply) => postMessage(reply));
});
