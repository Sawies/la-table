import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { TEXTS_OF_LINQ } from '@/01_game_linq/02_constants/textsOfLinq.ts';
import { WORDS_OF_LINQ } from '@/01_game_linq/02_constants/wordsOfLinq.ts';

export function roundOfLinq(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): Round {
  const texts = TEXTS_OF_LINQ[language];
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(WORDS_OF_LINQ[language], nameOfWord, namesSeen, 1, random);
  const secretWord = picks[0];
  const cardOfSpy: RoleCard = { theme: null, role: texts.roleOfSpy, sentence: texts.sentenceOfSpy, secretWord };
  const cardOfCounterSpy: RoleCard = {
    theme: null,
    role: texts.roleOfCounterSpy,
    sentence: texts.sentenceOfCounterSpy,
    secretWord: null,
  };

  const countOfSpies = Math.min(options.countOfSpies, countOfPlayers - 1);
  const cards: RoleCard[] = [];
  while (cards.length < countOfSpies) {
    cards.push(cardOfSpy);
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfCounterSpy);
  }

  return {
    cards: shuffle(cards, random),
    summary: texts.summary,
    phases: [],
    namesSeenAfter,
  };
}
