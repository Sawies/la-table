import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';

export const OPTIONS_OF_FAKE_ARTIST: OptionOfGame[] = [
  { id: 'hasUndercover', values: [0, 1], defaultValue: 1 },
  { id: 'secondsOfDrawingPerPlayer', values: [10, 20, 30], defaultValue: 20 },
];
