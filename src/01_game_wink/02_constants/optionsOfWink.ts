import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';

export const OPTIONS_OF_WINK: OptionOfGame[] = [
  { id: 'countOfSandmen', values: [1, 2, 3, COUNT_AT_RANDOM], defaultValue: 1 },
  { id: 'countOfAccusers', values: [1, 2], defaultValue: 1 },
];
