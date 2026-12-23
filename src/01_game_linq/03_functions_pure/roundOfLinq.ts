import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { orderFromRandomPlayer, turnsOfPlayers } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import { OPTIONS_OF_LINQ } from '@/01_game_linq/02_constants/optionsOfLinq.ts';
import { MAXIMUM_COUNT_OF_SPIES, MINIMUM_COUNT_OF_SPIES } from '@/01_game_linq/02_constants/rulesOfLinq.ts';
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
  const areRolesSecret = options.areRolesSecret === 1;
  const countOfFooledSpies = areRolesSecret ? 0 : options.hasFooledSpy;
  const maximumOfSpies = Math.min(MAXIMUM_COUNT_OF_SPIES, countOfPlayers - countOfFooledSpies - 1);
  const countOfSpies = countOfRole(options.countOfSpies, MINIMUM_COUNT_OF_SPIES, maximumOfSpies, random);
  const countOfWrongWords = areRolesSecret ? countOfPlayers - countOfSpies : countOfFooledSpies;
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(
    WORDS_OF_LINQ[language],
    nameOfWord,
    namesSeen,
    1 + countOfWrongWords,
    random
  );
  const [secretWord, ...wrongWords] = picks;
  const cardOfSpy: RoleCard = {
    theme: null,
    role: areRolesSecret ? texts.roleOfAgent : texts.roleOfSpy,
    trueRole: texts.roleOfSpy,
    secretWord,
    mission: areRolesSecret ? texts.missionOfAgent : texts.missionOfSpy,
  };
  const cardOfCounterSpy: RoleCard = {
    theme: null,
    role: texts.roleOfCounterSpy,
    trueRole: texts.roleOfCounterSpy,
    secretWord: null,
    mission: texts.missionOfCounterSpy,
  };

  const cards: RoleCard[] = [];
  while (cards.length < countOfSpies) {
    cards.push(cardOfSpy);
  }
  const trueRoleOfWrongWords = areRolesSecret ? texts.roleOfCounterSpy : texts.roleOfFooledSpy;
  for (const wrongWord of wrongWords) {
    cards.push({ ...cardOfSpy, trueRole: trueRoleOfWrongWords, secretWord: wrongWord });
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfCounterSpy);
  }

  const optionsPlayed = { ...options, hasFooledSpy: countOfFooledSpies };
  const orderOfPlayers = orderFromRandomPlayer(countOfPlayers, random);
  return {
    cards: shuffle(cards, random),
    summary: fillTemplate(texts.summary, labelsOfOptionsChosen(OPTIONS_OF_LINQ, texts.options, optionsPlayed)),
    orderOfPlayers,
    turns: turnsOfPlayers(orderOfPlayers, options.countOfLaps),
    secondsOfTurn: WITHOUT_TIME,
    hasZoneOfGame: false,
    phases: [],
    namesSeenAfter,
  };
}
