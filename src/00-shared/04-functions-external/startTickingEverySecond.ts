import { MILLISECONDS_BETWEEN_TICKS } from '@/00-shared/02-constants/ticking.ts';

export function startTickingEverySecond(onTick: () => void): () => void {
  const identifierOfInterval = setInterval(onTick, MILLISECONDS_BETWEEN_TICKS);
  return () => clearInterval(identifierOfInterval);
}
