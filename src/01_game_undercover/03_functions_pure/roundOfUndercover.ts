import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { orderFromRandomPlayer } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import type { PairOfWords } from '@/01_game_undercover/01_types/pairOfWords.ts';
import { PAIRS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/pairsOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import { countsOfUndercover } from '@/01_game_undercover/03_functions_pure/countsOfUndercover.ts';
import { rolesInPlayOfUndercover } from '@/01_game_undercover/03_functions_pure/rolesInPlayOfUndercover.ts';

function nameOfPair(pair: PairOfWords): string {
  return pair.word + '/' + pair.otherWord;
}

function orderFromPlayerWithWord(orderOfPlayers: number[], cards: RoleCard[]): number[] {
  const positionOfFirst = orderOfPlayers.findIndex((indexOfPlayer) => cards[indexOfPlayer].secretWord !== null);
  return [...orderOfPlayers.slice(positionOfFirst), ...orderOfPlayers.slice(0, positionOfFirst)];
}

export function roundOfUndercover(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): Round {
  const texts = TEXTS_OF_UNDERCOVER[language];
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(
    PAIRS_OF_UNDERCOVER[language],
    nameOfPair,
    namesSeen,
    1,
    random
  );
  const [secretWord, wrongWord] = shuffle([picks[0].word, picks[0].otherWord], random);
  const cardOfPlayer: RoleCard = {
    theme: null,
    role: texts.roles.player.name,
    trueRole: texts.roles.player.name,
    secretWord,
    mission: texts.missionOfPlayer,
  };
  const cardOfWrongWord: RoleCard = {
    ...cardOfPlayer,
    trueRole: texts.roles.wrongWord.name,
    secretWord: wrongWord,
  };
  const cardWithoutWord: RoleCard = {
    theme: null,
    role: texts.roles.withoutWord.name,
    trueRole: texts.roles.withoutWord.name,
    secretWord: null,
    mission: texts.missionWithoutWord,
  };

  const { countOfWrongWords, countOfPlayersWithoutWord } = countsOfUndercover(options, countOfPlayers, random);
  const cards: RoleCard[] = [];
  while (cards.length < countOfWrongWords) {
    cards.push(cardOfWrongWord);
  }
  while (cards.length < countOfWrongWords + countOfPlayersWithoutWord) {
    cards.push(cardWithoutWord);
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfPlayer);
  }

  const cardsOfPlayers = shuffle(cards, random);
  return {
    cards: cardsOfPlayers,
    taskOfTurn: texts.taskOfTurn,
    taskOfVote: texts.taskOfVote,
    rolesInPlay: rolesInPlayOfUndercover(language, options, countOfPlayers),
    orderOfPlayers: orderFromPlayerWithWord(orderFromRandomPlayer(countOfPlayers, random), cardsOfPlayers),
    turns: [],
    secondsOfTurn: WITHOUT_TIME,
    hasZoneOfGame: false,
    phases: [],
    namesSeenAfter,
  };
}
