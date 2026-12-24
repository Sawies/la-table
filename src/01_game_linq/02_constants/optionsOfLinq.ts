import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';

export const OPTIONS_OF_LINQ: OptionOfGame[] = [
  { id: 'countOfSpies', values: [2, 3, 4, COUNT_AT_RANDOM], defaultValue: 2 },
  { id: 'countOfLaps', values: [1, 2, 3], defaultValue: 1 },
];
