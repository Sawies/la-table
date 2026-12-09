import { MILLISECONDS_BETWEEN_TICKS } from '@/00_shared/02_constants/ticking.ts';

export function startTickingEverySecond(onTick: () => void): () => void {
  const identifierOfInterval = setInterval(onTick, MILLISECONDS_BETWEEN_TICKS);
  return () => clearInterval(identifierOfInterval);
}
