import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';

export const OPTIONS_OF_FLAGS: OptionOfGame[] = [
  { id: 'countOfFlags', values: [5, 10, 15, 20], defaultValue: 10 },
  { id: 'isZoomed', values: [0, 1], defaultValue: 0 },
  { id: 'secondsBetweenHints', values: [WITHOUT_TIME, 5, 10, 15], defaultValue: WITHOUT_TIME },
  { id: 'multiplierOfLastFlag', values: [1, 2, 3], defaultValue: 1 },
];
