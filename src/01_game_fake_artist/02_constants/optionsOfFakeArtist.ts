import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM, WITHOUT_LIMIT, WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';

export const OPTIONS_OF_FAKE_ARTIST: OptionOfGame[] = [
  { id: 'isDrawnOnPhone', values: [1, 0], defaultValue: 1 },
  { id: 'countOfImpostors', values: [0, 1, 2, COUNT_AT_RANDOM], defaultValue: 1 },
  { id: 'hasUndercover', values: [0, 1], defaultValue: 1 },
  {
    id: 'countOfStrokes',
    values: [WITHOUT_LIMIT, 1, 2, 3],
    defaultValue: WITHOUT_LIMIT,
    onlyWhen: { id: 'isDrawnOnPhone', value: 1 },
  },
  { id: 'areColorsFree', values: [0, 1], defaultValue: 0, onlyWhen: { id: 'isDrawnOnPhone', value: 1 } },
  { id: 'countOfLaps', values: [1, 2, 3], defaultValue: 2 },
  { id: 'secondsOfDrawingPerPlayer', values: [WITHOUT_TIME, 10, 20, 30], defaultValue: WITHOUT_TIME },
];
