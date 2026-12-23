import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { orderFromRandomPlayer } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import { MINIMUM_COUNT_OF_SANDMEN } from '@/01_game_wink/02_constants/rulesOfWink.ts';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';
import { maximumOfSandmen } from '@/01_game_wink/03_functions_pure/maximumOfSandmen.ts';
import { rolesInPlayOfWink } from '@/01_game_wink/03_functions_pure/rolesInPlayOfWink.ts';

export function roundOfWink(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): Round {
  const texts = TEXTS_OF_WINK[language];
  const countOfSandmen = countOfRole(
    options.countOfSandmen,
    MINIMUM_COUNT_OF_SANDMEN,
    maximumOfSandmen(countOfPlayers),
    random
  );
  const cardOfSandman: RoleCard = {
    theme: null,
    role: texts.roles.sandman.name,
    trueRole: texts.roles.sandman.name,
    labelOfWord: texts.labelOfPower,
    secretWord: texts.powerOfSandman,
    mission: texts.missionOfSandman,
  };
  const cardOfPlayer: RoleCard = {
    theme: null,
    role: texts.roles.player.name,
    trueRole: texts.roles.player.name,
    labelOfWord: texts.labelOfPower,
    labelOfNoWord: texts.powerOfPlayer,
    secretWord: null,
    mission: texts.missionOfPlayer,
  };

  const cards: RoleCard[] = [];
  while (cards.length < countOfSandmen) {
    cards.push(cardOfSandman);
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfPlayer);
  }

  return {
    cards: shuffle(cards, random),
    taskOfTurn: texts.taskOfTurn,
    taskOfVote: texts.taskOfVote,
    rolesInPlay: rolesInPlayOfWink(language, options, countOfPlayers),
    orderOfPlayers: orderFromRandomPlayer(countOfPlayers, random),
    turns: [],
    secondsOfTurn: WITHOUT_TIME,
    hasZoneOfGame: false,
    phases: [],
    namesSeenAfter: namesSeen,
  };
}
