import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { WITH_DECOYS, WITHOUT_DECOYS } from '@/01_game_signs/02_constants/rulesOfSigns.ts';

export const OPTIONS_OF_SIGNS: OptionOfGame[] = [
  { id: 'countOfDuos', values: [1, 2, 3, COUNT_AT_RANDOM], defaultValue: 2 },
  { id: 'gesturesOfOthers', values: [WITH_DECOYS, WITHOUT_DECOYS], defaultValue: WITH_DECOYS },
];
