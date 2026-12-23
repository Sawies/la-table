import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { PhaseOfTimer } from '@/00_shared/01_types/phaseOfTimer.ts';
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
import { hintOfWord } from '@/01_game_insider/03_functions_pure/hintOfWord.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { MAXIMUM_COUNT_OF_INSIDERS, MINIMUM_COUNT_OF_INSIDERS } from '@/01_game_insider/02_constants/rulesOfInsider.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';
import { WORDS_OF_INSIDER } from '@/01_game_insider/02_constants/wordsOfInsider.ts';

function orderWithout(orderOfPlayers: number[], indexOfPlayerLeftOut: number): number[] {
  const order: number[] = [];
  for (const indexOfPlayer of orderOfPlayers) {
    if (indexOfPlayer !== indexOfPlayerLeftOut) order.push(indexOfPlayer);
  }
  return order;
}

function phasesOfQuestions(name: string, seconds: number): PhaseOfTimer[] {
  if (seconds === WITHOUT_TIME) return [];
  return [{ name, seconds }];
}

export function roundOfInsider(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): Round {
  const texts = TEXTS_OF_INSIDER[language];
  const isWithoutInsider = options.countOfInsiders === 0;
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(WORDS_OF_INSIDER[language], nameOfWord, namesSeen, 1, random);
  const secretWord = picks[0];
  const cardOfMaster: RoleCard = {
    theme: null,
    role: texts.roles.master.name,
    trueRole: texts.roles.master.name,
    secretWord,
    mission: texts.missionOfMaster,
  };
  const cardOfInsider: RoleCard = {
    theme: null,
    role: texts.roles.insider.name,
    trueRole: texts.roles.insider.name,
    secretWord,
    mission: texts.missionOfInsider,
  };
  const cardOfPlayer: RoleCard = {
    theme: null,
    role: texts.roles.player.name,
    trueRole: texts.roles.player.name,
    secretWord: null,
    mission: isWithoutInsider ? texts.missionOfPlayerWithoutInsider : texts.missionOfPlayer,
  };
  const cardOfWitness: RoleCard = {
    theme: null,
    role: texts.roles.witness.name,
    trueRole: texts.roles.witness.name,
    secretWord: hintOfWord(secretWord),
    mission: texts.missionOfWitness,
  };

  const maximumOfInsiders = Math.min(MAXIMUM_COUNT_OF_INSIDERS, countOfPlayers - 2);
  const countOfInsiders = countOfRole(options.countOfInsiders, MINIMUM_COUNT_OF_INSIDERS, maximumOfInsiders, random);
  const cards = [cardOfMaster];
  while (cards.length < 1 + countOfInsiders) {
    cards.push(cardOfInsider);
  }
  if (options.hasWitness === 1) cards.push(cardOfWitness);
  while (cards.length < countOfPlayers) {
    cards.push(cardOfPlayer);
  }

  const cardsOfPlayers = shuffle(cards, random);
  const orderOfPlayers = orderFromRandomPlayer(countOfPlayers, random);
  const orderOfQuestions = orderWithout(orderOfPlayers, cardsOfPlayers.indexOf(cardOfMaster));

  return {
    cards: cardsOfPlayers,
    taskOfTurn: texts.taskOfTurn,
    taskOfVote: isWithoutInsider ? texts.taskOfVoteWithoutInsider : texts.taskOfVote,
    reminderOfRoles: fillTemplate(
      texts.reminderOfRoles,
      labelsOfOptionsChosen(OPTIONS_OF_INSIDER, texts.options, options)
    ),
    orderOfPlayers,
    turns: turnsOfPlayers(orderOfQuestions, options.countOfLaps),
    secondsOfTurn: WITHOUT_TIME,
    hasZoneOfGame: false,
    phases: phasesOfQuestions(texts.nameOfPhaseOfQuestions, options.secondsOfQuestions),
    namesSeenAfter,
  };
}
