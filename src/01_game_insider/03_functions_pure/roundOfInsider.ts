import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { orderFromPlayerWho, orderFromRandomPlayer } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import { MINIMUM_COUNT_OF_INSIDERS } from '@/01_game_insider/02_constants/rulesOfInsider.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';
import { WORDS_OF_INSIDER } from '@/01_game_insider/02_constants/wordsOfInsider.ts';
import { maximumOfInsiders } from '@/01_game_insider/03_functions_pure/maximumOfInsiders.ts';
import { rolesInPlayOfInsider } from '@/01_game_insider/03_functions_pure/rolesInPlayOfInsider.ts';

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

  const maximum = maximumOfInsiders(countOfPlayers);
  const countOfInsiders = countOfRole(options.countOfInsiders, MINIMUM_COUNT_OF_INSIDERS, maximum, random);
  const cards = [cardOfMaster];
  while (cards.length < 1 + countOfInsiders) {
    cards.push(cardOfInsider);
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfPlayer);
  }

  const cardsOfPlayers = shuffle(cards, random);
  const orderOfPlayers = orderFromRandomPlayer(countOfPlayers, random);
  return {
    cards: cardsOfPlayers,
    taskOfTurn: texts.taskOfTurn,
    taskOfVote: isWithoutInsider ? texts.taskOfVoteWithoutInsider : texts.taskOfVote,
    rolesInPlay: rolesInPlayOfInsider(language, options, countOfPlayers),
    orderOfPlayers: orderFromPlayerWho(orderOfPlayers, cardsOfPlayers, (card) => card !== cardOfMaster),
    namesSeenAfter,
  };
}
