import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';

export const OPTIONS_OF_INSIDER: OptionOfGame[] = [
  { id: 'countOfInsiders', values: [1, 2, COUNT_AT_RANDOM], defaultValue: 1 },
  { id: 'secondsOfQuestions', values: [180, 300, 420, 600], defaultValue: 300 },
];
