import type { StateOfFlags } from '@/01_game_flags/01_types/stateOfFlags.ts';
import { SHARE_OF_FLAG_AT_START } from '@/01_game_flags/02_constants/rulesOfFlags.ts';
import { HEIGHT_OF_FLAG, WIDTH_OF_FLAG } from '@/01_game_flags/02_constants/sizeOfFlag.ts';
import { lettersOfName } from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';

const PLACES_OF_VIEW = [
  { x: 0.2, y: 0.3 },
  { x: 0.8, y: 0.7 },
  { x: 0.5, y: 0.5 },
  { x: 0.8, y: 0.3 },
  { x: 0.2, y: 0.7 },
];

function shareOfFlagShown(state: StateOfFlags): number {
  if (!state.isZoomed || state.phase !== 'guessing') return 1;
  const countOfLetters = lettersOfName(state.flags[state.indexOfFlag].name).length;
  return SHARE_OF_FLAG_AT_START + ((1 - SHARE_OF_FLAG_AT_START) * state.lettersShown.length) / countOfLetters;
}

export function viewOfFlag(state: StateOfFlags): string {
  const share = shareOfFlagShown(state);
  const place = PLACES_OF_VIEW[state.indexOfFlag % PLACES_OF_VIEW.length];
  const width = WIDTH_OF_FLAG * share;
  const height = HEIGHT_OF_FLAG * share;
  const left = (WIDTH_OF_FLAG - width) * place.x;
  const top = (HEIGHT_OF_FLAG - height) * place.y;
  return [left, top, width, height].join(' ');
}
