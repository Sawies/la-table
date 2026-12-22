import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';

export const OPTIONS_OF_FAKE_ARTIST: OptionOfGame[] = [
  { id: 'countOfFakes', values: [1, 2, COUNT_AT_RANDOM], defaultValue: 1 },
  { id: 'hasUndercover', values: [0, 1], defaultValue: 1 },
  { id: 'secondsOfDrawingPerPlayer', values: [10, 20, 30], defaultValue: 20 },
];
