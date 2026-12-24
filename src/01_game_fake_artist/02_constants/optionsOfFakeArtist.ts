import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNTS_OF_HIDDEN_ROLE } from '@/00_shared/02_constants/hiddenRoles.ts';
import { THEME_HIDDEN, THEME_SHOWN } from '@/01_game_fake_artist/02_constants/rulesOfFakeArtist.ts';

export const OPTIONS_OF_FAKE_ARTIST: OptionOfGame[] = [
  { id: 'countOfWrongWords', values: COUNTS_OF_HIDDEN_ROLE, defaultValue: 1 },
  { id: 'countOfPlayersWithoutWord', values: COUNTS_OF_HIDDEN_ROLE, defaultValue: 1 },
  { id: 'themeOnScreen', values: [THEME_SHOWN, THEME_HIDDEN], defaultValue: THEME_SHOWN },
];
