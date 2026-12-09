import type { Language } from '@/00_shared/01_types/language.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { pickOne } from '@/00_shared/03_functions_pure/pickOne.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { COUNT_OF_SPIES } from '@/01_game_linq/02_constants/rulesOfLinq.ts';
import { TEXTS_OF_LINQ } from '@/01_game_linq/02_constants/textsOfLinq.ts';
import { WORDS_OF_LINQ } from '@/01_game_linq/02_constants/wordsOfLinq.ts';

export function roundOfLinq(countOfPlayers: number, language: Language, random: () => number): Round {
  const texts = TEXTS_OF_LINQ[language];
  const secretWord = pickOne(WORDS_OF_LINQ[language], random);
  const cardOfSpy: RoleCard = { theme: null, role: texts.roleOfSpy, sentence: texts.sentenceOfSpy, secretWord };
  const cardOfCounterSpy: RoleCard = {
    theme: null,
    role: texts.roleOfCounterSpy,
    sentence: texts.sentenceOfCounterSpy,
    secretWord: null,
  };

  const cards: RoleCard[] = [];
  while (cards.length < COUNT_OF_SPIES) {
    cards.push(cardOfSpy);
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfCounterSpy);
  }

  return {
    cards: shuffle(cards, random),
    summary: texts.summary,
    phases: [],
  };
}
