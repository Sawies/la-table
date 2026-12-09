import type { Language } from '@/00_shared/01_types/language.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { pickOne } from '@/00_shared/03_functions_pure/pickOne.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import {
  SECONDS_OF_DEBATE,
  SECONDS_OF_DRAWING_PER_PLAYER,
} from '@/01_game_fake_artist/02_constants/rulesOfFakeArtist.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { THEMES_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/themesOfFakeArtist.ts';

export function roundOfFakeArtist(countOfPlayers: number, language: Language, random: () => number): Round {
  const texts = TEXTS_OF_FAKE_ARTIST[language];
  const { theme, word, undercover } = pickOne(THEMES_OF_FAKE_ARTIST[language], random);
  const cardOfFake: RoleCard = { theme, role: texts.roleOfFake, sentence: texts.sentenceOfFake, secretWord: null };
  const cardOfUndercover: RoleCard = {
    theme,
    role: texts.roleOfUndercover,
    sentence: texts.sentenceOfUndercover,
    secretWord: undercover,
  };
  const cardOfArtist: RoleCard = {
    theme,
    role: texts.roleOfArtist,
    sentence: texts.sentenceOfArtist,
    secretWord: word,
  };

  const cards = [cardOfFake, cardOfUndercover];
  while (cards.length < countOfPlayers) {
    cards.push(cardOfArtist);
  }

  const secondsOfDrawing = countOfPlayers * SECONDS_OF_DRAWING_PER_PLAYER;
  const valuesOfDrawing = { count: countOfPlayers, seconds: SECONDS_OF_DRAWING_PER_PLAYER };
  return {
    cards: shuffle(cards, random),
    summary: fillTemplate(texts.summary, { theme }),
    phases: [
      { name: fillTemplate(texts.nameOfPhaseOfDrawing, { ...valuesOfDrawing, turn: 1 }), seconds: secondsOfDrawing },
      { name: fillTemplate(texts.nameOfPhaseOfDrawing, { ...valuesOfDrawing, turn: 2 }), seconds: secondsOfDrawing },
      { name: texts.nameOfPhaseOfDebate, seconds: SECONDS_OF_DEBATE },
    ],
  };
}
