import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { MAXIMUM_COUNT_OF_INSIDERS, MINIMUM_COUNT_OF_INSIDERS } from '@/01_game_insider/02_constants/rulesOfInsider.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';
import { WORDS_OF_INSIDER } from '@/01_game_insider/02_constants/wordsOfInsider.ts';

export function roundOfInsider(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): Round {
  const texts = TEXTS_OF_INSIDER[language];
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(WORDS_OF_INSIDER[language], nameOfWord, namesSeen, 1, random);
  const secretWord = picks[0];
  const sentence = texts.sentenceOfSecretWord;
  const cardOfMaster: RoleCard = { theme: null, role: texts.roleOfMaster, sentence, secretWord };
  const cardOfInsider: RoleCard = { theme: null, role: texts.roleOfInsider, sentence, secretWord };
  const cardOfCitizen: RoleCard = {
    theme: null,
    role: texts.roleOfCitizen,
    sentence: texts.sentenceOfCitizen,
    secretWord: null,
  };

  const maximumOfInsiders = Math.min(MAXIMUM_COUNT_OF_INSIDERS, countOfPlayers - 2);
  const countOfInsiders = countOfRole(options.countOfInsiders, MINIMUM_COUNT_OF_INSIDERS, maximumOfInsiders, random);
  const cards = [cardOfMaster];
  while (cards.length < 1 + countOfInsiders) {
    cards.push(cardOfInsider);
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfCitizen);
  }

  return {
    cards: shuffle(cards, random),
    summary: fillTemplate(texts.summary, labelsOfOptionsChosen(OPTIONS_OF_INSIDER, texts.options, options)),
    phases: [{ name: texts.nameOfPhaseOfQuestions, seconds: options.secondsOfQuestions }],
    namesSeenAfter,
  };
}
