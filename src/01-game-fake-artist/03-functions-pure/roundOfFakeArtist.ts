import type { RoleCard } from '@/00-shared/01-types/roleCard.ts';
import type { Round } from '@/00-shared/01-types/round.ts';
import { pickOne } from '@/00-shared/03-functions-pure/pickOne.ts';
import { shuffle } from '@/00-shared/03-functions-pure/shuffle.ts';
import type { ThemeOfFakeArtist } from '@/01-game-fake-artist/01-types/themeOfFakeArtist.ts';
import {
  SECONDS_OF_DEBATE,
  SECONDS_OF_DRAWING_PER_PLAYER,
} from '@/01-game-fake-artist/02-constants/rulesOfFakeArtist.ts';
import themesOfFakeArtist from '@/01-game-fake-artist/02-constants/themesOfFakeArtist.json';

export function roundOfFakeArtist(countOfPlayers: number, random: () => number): Round {
  const themes: ThemeOfFakeArtist[] = themesOfFakeArtist;
  const { theme, word, undercover } = pickOne(themes, random);
  const cardOfFake: RoleCard = { theme, role: 'Fake Artist', sentence: "Tu n'as pas de mot.", secretWord: null };
  const cardOfUndercover: RoleCard = { theme, role: 'Undercover', sentence: 'Mot proche :', secretWord: undercover };
  const cardOfArtist: RoleCard = { theme, role: 'Artiste', sentence: 'Mot à dessiner :', secretWord: word };

  const cards = [cardOfFake, cardOfUndercover];
  while (cards.length < countOfPlayers) {
    cards.push(cardOfArtist);
  }

  const secondsOfDrawing = countOfPlayers * SECONDS_OF_DRAWING_PER_PLAYER;
  const nameOfDrawing = '(' + countOfPlayers + ' × ' + SECONDS_OF_DRAWING_PER_PLAYER + ' s)';
  return {
    cards: shuffle(cards, random),
    summary: 'Thème : ' + theme + '. Un Fake Artist et un Undercover sont en jeu.',
    phases: [
      { name: '🎨 Dessin, tour 1 ' + nameOfDrawing, seconds: secondsOfDrawing },
      { name: '🎨 Dessin, tour 2 ' + nameOfDrawing, seconds: secondsOfDrawing },
      { name: '🗣️ Débat et vote', seconds: SECONDS_OF_DEBATE },
    ],
  };
}
