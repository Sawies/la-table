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
import { MAXIMUM_COUNT_OF_PARTNERS, MINIMUM_COUNT_OF_PARTNERS } from '@/01_game_linq/02_constants/rulesOfLinq.ts';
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
  const countOfWrongWordsChosen = areRolesSecret ? 0 : options.hasFooledSpy;
  const maximumOfPartners = Math.min(MAXIMUM_COUNT_OF_PARTNERS, countOfPlayers - countOfWrongWordsChosen - 1);
  const countOfPartners = countOfRole(options.countOfSpies, MINIMUM_COUNT_OF_PARTNERS, maximumOfPartners, random);
  const countOfWrongWords = areRolesSecret ? countOfPlayers - countOfPartners : countOfWrongWordsChosen;
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(
    WORDS_OF_LINQ[language],
    nameOfWord,
    namesSeen,
    1 + countOfWrongWords,
    random
  );
  const [secretWord, ...wrongWords] = picks;
  const cardOfPartner: RoleCard = {
    theme: null,
    role: areRolesSecret ? texts.nameOfSecretRole : texts.roles.partner.name,
    trueRole: texts.roles.partner.name,
    secretWord,
    mission: areRolesSecret ? texts.missionOfSecretRole : texts.missionOfPartner,
  };
  const cardWithoutWord: RoleCard = {
    theme: null,
    role: texts.roles.withoutWord.name,
    trueRole: texts.roles.withoutWord.name,
    secretWord: null,
    mission: texts.missionWithoutWord,
  };

  const cards: RoleCard[] = [];
  while (cards.length < countOfPartners) {
    cards.push(cardOfPartner);
  }
  for (const wrongWord of wrongWords) {
    cards.push({ ...cardOfPartner, trueRole: texts.roles.wrongWord.name, secretWord: wrongWord });
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardWithoutWord);
  }

  const reminderOfRoles = areRolesSecret ? texts.reminderOfSecretRoles : texts.reminderOfRoles;
  const orderOfPlayers = orderFromRandomPlayer(countOfPlayers, random);
  return {
    cards: shuffle(cards, random),
    taskOfTurn: texts.taskOfTurn,
    taskOfVote: texts.taskOfVote,
    reminderOfRoles: fillTemplate(reminderOfRoles, labelsOfOptionsChosen(OPTIONS_OF_LINQ, texts.options, options)),
    orderOfPlayers,
    turns: turnsOfPlayers(orderOfPlayers, options.countOfLaps),
    secondsOfTurn: WITHOUT_TIME,
    hasZoneOfGame: false,
    phases: [],
    namesSeenAfter,
  };
}
