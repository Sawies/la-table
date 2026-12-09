import type { Language } from '@/00_shared/01_types/language.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { pickOne } from '@/00_shared/03_functions_pure/pickOne.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { SECONDS_OF_QUESTIONS } from '@/01_game_insider/02_constants/rulesOfInsider.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';
import { WORDS_OF_INSIDER } from '@/01_game_insider/02_constants/wordsOfInsider.ts';

export function roundOfInsider(countOfPlayers: number, language: Language, random: () => number): Round {
  const texts = TEXTS_OF_INSIDER[language];
  const secretWord = pickOne(WORDS_OF_INSIDER[language], random);
  const sentence = texts.sentenceOfSecretWord;
  const cardOfMaster: RoleCard = { theme: null, role: texts.roleOfMaster, sentence, secretWord };
  const cardOfInsider: RoleCard = { theme: null, role: texts.roleOfInsider, sentence, secretWord };
  const cardOfCitizen: RoleCard = {
    theme: null,
    role: texts.roleOfCitizen,
    sentence: texts.sentenceOfCitizen,
    secretWord: null,
  };

  const cards = [cardOfMaster, cardOfInsider];
  while (cards.length < countOfPlayers) {
    cards.push(cardOfCitizen);
  }

  return {
    cards: shuffle(cards, random),
    summary: texts.summary,
    phases: [{ name: texts.nameOfPhaseOfQuestions, seconds: SECONDS_OF_QUESTIONS }],
  };
}
