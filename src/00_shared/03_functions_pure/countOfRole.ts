import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';

export function countOfRole(countChosen: number, minimum: number, maximum: number, random: () => number): number {
  if (countChosen !== COUNT_AT_RANDOM) return Math.min(countChosen, maximum);
  return minimum + Math.floor(random() * (maximum - minimum + 1));
}
