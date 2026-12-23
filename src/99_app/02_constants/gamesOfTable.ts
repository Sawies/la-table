import type { Game } from '@/00_shared/01_types/game.ts';
import { MINIMUM_COUNT_OF_PLAYERS, MINIMUM_COUNT_OF_PLAYERS_OF_ROLES } from '@/00_shared/02_constants/players.ts';
import { OPTIONS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/optionsOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import { rolesInPlayOfDetectives } from '@/01_game_detectives/03_functions_pure/rolesInPlayOfDetectives.ts';
import { roundOfDetectives } from '@/01_game_detectives/03_functions_pure/roundOfDetectives.ts';
import { OPTIONS_OF_FLAGS } from '@/01_game_flags/02_constants/optionsOfFlags.ts';
import { TEXTS_OF_FLAGS } from '@/01_game_flags/02_constants/textsOfFlags.ts';
import { startFlags } from '@/01_game_flags/06_stores/storeOfFlags.ts';
import { OPTIONS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/optionsOfFakeArtist.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { rolesInPlayOfFakeArtist } from '@/01_game_fake_artist/03_functions_pure/rolesInPlayOfFakeArtist.ts';
import { roundOfFakeArtist } from '@/01_game_fake_artist/03_functions_pure/roundOfFakeArtist.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';
import { rolesInPlayOfInsider } from '@/01_game_insider/03_functions_pure/rolesInPlayOfInsider.ts';
import { roundOfInsider } from '@/01_game_insider/03_functions_pure/roundOfInsider.ts';
import { MINIMUM_COUNT_OF_PLAYERS_OF_KEMS } from '@/01_game_kems/02_constants/rulesOfKems.ts';
import { TEXTS_OF_KEMS } from '@/01_game_kems/02_constants/textsOfKems.ts';
import { MINIMUM_COUNT_OF_PLAYERS_OF_LEMONS } from '@/01_game_lemons/02_constants/rulesOfLemons.ts';
import { TEXTS_OF_LEMONS } from '@/01_game_lemons/02_constants/textsOfLemons.ts';
import { OPTIONS_OF_LINQ } from '@/01_game_linq/02_constants/optionsOfLinq.ts';
import { TEXTS_OF_LINQ } from '@/01_game_linq/02_constants/textsOfLinq.ts';
import { rolesInPlayOfLinq } from '@/01_game_linq/03_functions_pure/rolesInPlayOfLinq.ts';
import { roundOfLinq } from '@/01_game_linq/03_functions_pure/roundOfLinq.ts';
import { OPTIONS_OF_RUMOR } from '@/01_game_rumor/02_constants/optionsOfRumor.ts';
import { MINIMUM_COUNT_OF_PLAYERS_OF_RUMOR } from '@/01_game_rumor/02_constants/rulesOfRumor.ts';
import { TEXTS_OF_RUMOR } from '@/01_game_rumor/02_constants/textsOfRumor.ts';
import { startRumor } from '@/01_game_rumor/06_stores/storeOfRumor.ts';
import { OPTIONS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/optionsOfOutOfTime.ts';
import { MINIMUM_COUNT_OF_PLAYERS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/rulesOfOutOfTime.ts';
import { TEXTS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/textsOfOutOfTime.ts';
import { startOutOfTime } from '@/01_game_out_of_time/06_stores/storeOfOutOfTime.ts';
import { OPTIONS_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/optionsOfSameWave.ts';
import { TEXTS_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/textsOfSameWave.ts';
import { startSameWave } from '@/01_game_same_wave/06_stores/storeOfSameWave.ts';
import { OPTIONS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/optionsOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import { rolesInPlayOfUndercover } from '@/01_game_undercover/03_functions_pure/rolesInPlayOfUndercover.ts';
import { roundOfUndercover } from '@/01_game_undercover/03_functions_pure/roundOfUndercover.ts';
import { OPTIONS_OF_SIGNS } from '@/01_game_signs/02_constants/optionsOfSigns.ts';
import { TEXTS_OF_SIGNS } from '@/01_game_signs/02_constants/textsOfSigns.ts';
import { rolesInPlayOfSigns } from '@/01_game_signs/03_functions_pure/rolesInPlayOfSigns.ts';
import { roundOfSigns } from '@/01_game_signs/03_functions_pure/roundOfSigns.ts';
import { OPTIONS_OF_WINK } from '@/01_game_wink/02_constants/optionsOfWink.ts';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';
import { rolesInPlayOfWink } from '@/01_game_wink/03_functions_pure/rolesInPlayOfWink.ts';
import { roundOfWink } from '@/01_game_wink/03_functions_pure/roundOfWink.ts';

export const GAMES_OF_TABLE: Game[] = [
  {
    id: 'insider',
    kind: 'roles',
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_ROLES,
    emoji: '🤫',
    accentHue: 210,
    options: OPTIONS_OF_INSIDER,
    texts: TEXTS_OF_INSIDER,
    rolesInPlay: rolesInPlayOfInsider,
    dealRound: roundOfInsider,
  },
  {
    id: 'fake_artist',
    kind: 'roles',
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_ROLES,
    emoji: '🎨',
    accentHue: 0,
    options: OPTIONS_OF_FAKE_ARTIST,
    texts: TEXTS_OF_FAKE_ARTIST,
    rolesInPlay: rolesInPlayOfFakeArtist,
    dealRound: roundOfFakeArtist,
  },
  {
    id: 'undercover',
    kind: 'roles',
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_ROLES,
    emoji: '🎭',
    accentHue: 35,
    options: OPTIONS_OF_UNDERCOVER,
    texts: TEXTS_OF_UNDERCOVER,
    rolesInPlay: rolesInPlayOfUndercover,
    dealRound: roundOfUndercover,
  },
  {
    id: 'linq',
    kind: 'roles',
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_ROLES,
    emoji: '🤝',
    accentHue: 72,
    options: OPTIONS_OF_LINQ,
    texts: TEXTS_OF_LINQ,
    rolesInPlay: rolesInPlayOfLinq,
    dealRound: roundOfLinq,
  },
  {
    id: 'detectives',
    kind: 'roles',
    isInTest: true,
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_ROLES,
    emoji: '🔎',
    accentHue: 300,
    options: OPTIONS_OF_DETECTIVES,
    texts: TEXTS_OF_DETECTIVES,
    rolesInPlay: rolesInPlayOfDetectives,
    dealRound: roundOfDetectives,
  },
  {
    id: 'flags',
    kind: 'play',
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS,
    emoji: '🚩',
    accentHue: 165,
    options: OPTIONS_OF_FLAGS,
    texts: TEXTS_OF_FLAGS,
    startPlay: startFlags,
  },
  {
    id: 'same_wave',
    kind: 'play',
    isInTest: true,
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS,
    emoji: '🎯',
    accentHue: 188,
    options: OPTIONS_OF_SAME_WAVE,
    texts: TEXTS_OF_SAME_WAVE,
    startPlay: startSameWave,
  },
  {
    id: 'out_of_time',
    kind: 'play',
    isInTest: true,
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_OUT_OF_TIME,
    emoji: '⏳',
    accentHue: 330,
    options: OPTIONS_OF_OUT_OF_TIME,
    texts: TEXTS_OF_OUT_OF_TIME,
    startPlay: startOutOfTime,
  },
  {
    id: 'rumor',
    kind: 'play',
    isInTest: true,
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_RUMOR,
    emoji: '📰',
    accentHue: 120,
    options: OPTIONS_OF_RUMOR,
    texts: TEXTS_OF_RUMOR,
    startPlay: startRumor,
  },
  {
    id: 'signs',
    kind: 'roles',
    isInTest: true,
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_ROLES,
    emoji: '🤞',
    accentHue: 50,
    options: OPTIONS_OF_SIGNS,
    texts: TEXTS_OF_SIGNS,
    rolesInPlay: rolesInPlayOfSigns,
    dealRound: roundOfSigns,
  },
  {
    id: 'wink',
    kind: 'roles',
    isInTest: true,
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_ROLES,
    emoji: '😉',
    accentHue: 255,
    options: OPTIONS_OF_WINK,
    texts: TEXTS_OF_WINK,
    rolesInPlay: rolesInPlayOfWink,
    dealRound: roundOfWink,
  },
  {
    id: 'kems',
    kind: 'without_phone',
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_KEMS,
    emoji: '🃏',
    accentHue: 145,
    options: [],
    texts: TEXTS_OF_KEMS,
  },
  {
    id: 'lemons',
    kind: 'without_phone',
    minimumCountOfPlayers: MINIMUM_COUNT_OF_PLAYERS_OF_LEMONS,
    emoji: '🍋',
    accentHue: 95,
    options: [],
    texts: TEXTS_OF_LEMONS,
  },
];
