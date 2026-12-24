import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { COUNTS_OF_INSIDERS } from '@/01_game_insider/02_constants/rulesOfInsider.ts';

export const OPTIONS_OF_INSIDER: OptionOfGame[] = [
  { id: 'countOfInsiders', values: [...COUNTS_OF_INSIDERS, COUNT_AT_RANDOM], defaultValue: 1 },
];
