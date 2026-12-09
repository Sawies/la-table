import type { Game } from '@/00-shared/01-types/game.ts';
import { NAME_OF_FAKE_ARTIST } from '@/01-game-fake-artist/02-constants/rulesOfFakeArtist.ts';
import { roundOfFakeArtist } from '@/01-game-fake-artist/03-functions-pure/roundOfFakeArtist.ts';
import { NAME_OF_INSIDER } from '@/01-game-insider/02-constants/rulesOfInsider.ts';
import { roundOfInsider } from '@/01-game-insider/03-functions-pure/roundOfInsider.ts';
import { NAME_OF_LINQ } from '@/01-game-linq/02-constants/rulesOfLinq.ts';
import { roundOfLinq } from '@/01-game-linq/03-functions-pure/roundOfLinq.ts';

export const GAMES_OF_TABLE: Game[] = [
  { name: NAME_OF_INSIDER, dealRound: roundOfInsider },
  { name: NAME_OF_FAKE_ARTIST, dealRound: roundOfFakeArtist },
  { name: NAME_OF_LINQ, dealRound: roundOfLinq },
];
