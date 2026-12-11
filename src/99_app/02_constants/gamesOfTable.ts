import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_FLAGS } from '@/01_game_flags/02_constants/textsOfFlags.ts';
import { startFlags } from '@/01_game_flags/06_stores/storeOfFlags.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { roundOfFakeArtist } from '@/01_game_fake_artist/03_functions_pure/roundOfFakeArtist.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';
import { roundOfInsider } from '@/01_game_insider/03_functions_pure/roundOfInsider.ts';
import { TEXTS_OF_LINQ } from '@/01_game_linq/02_constants/textsOfLinq.ts';
import { roundOfLinq } from '@/01_game_linq/03_functions_pure/roundOfLinq.ts';

export const GAMES_OF_TABLE: Game[] = [
  { id: 'insider', kind: 'roles', emoji: '🕵️', accentHue: 210, texts: TEXTS_OF_INSIDER, dealRound: roundOfInsider },
  {
    id: 'fake_artist',
    kind: 'roles',
    emoji: '🎨',
    accentHue: 0,
    texts: TEXTS_OF_FAKE_ARTIST,
    dealRound: roundOfFakeArtist,
  },
  { id: 'linq', kind: 'roles', emoji: '🔗', accentHue: 72, texts: TEXTS_OF_LINQ, dealRound: roundOfLinq },
  { id: 'flags', kind: 'play', emoji: '🌍', accentHue: 165, texts: TEXTS_OF_FLAGS, startPlay: startFlags },
];
