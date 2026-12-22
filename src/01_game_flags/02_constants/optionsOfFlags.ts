import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';

export const OPTIONS_OF_FLAGS: OptionOfGame[] = [
  { id: 'countOfFlags', values: [5, 10, 15, 20], defaultValue: 10 },
  { id: 'secondsBetweenHints', values: [5, 10, 15], defaultValue: 10 },
  { id: 'multiplierOfLastFlag', values: [1, 2, 3], defaultValue: 1 },
];
