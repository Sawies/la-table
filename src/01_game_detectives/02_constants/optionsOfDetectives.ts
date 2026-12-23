import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';

export const OPTIONS_OF_DETECTIVES: OptionOfGame[] = [
  { id: 'countOfImpostors', values: [1, 2, COUNT_AT_RANDOM], defaultValue: 1 },
  { id: 'countOfLaps', values: [1, 2, 3], defaultValue: 2 },
  { id: 'countOfPicturesInHand', values: [4, 6], defaultValue: 4 },
];
