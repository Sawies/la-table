import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import type { StateOfOutOfTime, WordOfTurn } from '@/01_game_out_of_time/01_types/stateOfOutOfTime.ts';
import { indexOfTeamInTurn, teamsOfPlayers } from '@/01_game_out_of_time/03_functions_pure/teamsOfPlayers.ts';

export function makeStateOfOutOfTime(
  orderOfPlayers: number[],
  words: string[],
  secondsOfTurn: number,
  countOfRounds: number
): StateOfOutOfTime {
  const teams = teamsOfPlayers(orderOfPlayers);
  return {
    words,
    teams,
    points: Array<number>(teams.length).fill(0),
    countOfRounds,
    secondsOfTurn,
    indexOfRound: 0,
    indexOfTurn: 0,
    pile: words,
    wordsOfTurn: [],
    secondsLeft: secondsOfTurn,
    phase: 'teams',
  };
}

export function shuffleTeams(state: StateOfOutOfTime, random: () => number): StateOfOutOfTime {
  if (state.phase !== 'teams') return state;
  return { ...state, teams: teamsOfPlayers(shuffle(state.teams.flat(), random)) };
}

export function keepTeams(state: StateOfOutOfTime): StateOfOutOfTime {
  if (state.phase !== 'teams') return state;
  return { ...state, phase: 'announcing' };
}

export function startRoundOfWords(state: StateOfOutOfTime): StateOfOutOfTime {
  if (state.phase !== 'announcing') return state;
  return { ...state, phase: 'passing' };
}

export function startTurn(state: StateOfOutOfTime): StateOfOutOfTime {
  if (state.phase !== 'passing') return state;
  return { ...state, wordsOfTurn: [], secondsLeft: state.secondsOfTurn, phase: 'guessing' };
}

function withWordOfTurn(wordsOfTurn: WordOfTurn[], word: string, isFound: boolean): WordOfTurn[] {
  const position = wordsOfTurn.findIndex((wordOfTurn) => wordOfTurn.word === word);
  if (position === -1) return [...wordsOfTurn, { word, isFound }];
  return wordsOfTurn.with(position, { word, isFound });
}

export function findWord(state: StateOfOutOfTime): StateOfOutOfTime {
  if (state.phase !== 'guessing') return state;
  const [word, ...pile] = state.pile;
  const phase = pile.length === 0 ? 'checking' : 'guessing';
  return { ...state, pile, wordsOfTurn: withWordOfTurn(state.wordsOfTurn, word, true), phase };
}

export function canPassWord(state: StateOfOutOfTime): boolean {
  return state.phase === 'guessing' && state.pile.length > 1;
}

export function passWord(state: StateOfOutOfTime): StateOfOutOfTime {
  if (!canPassWord(state)) return state;
  const [word, ...pile] = state.pile;
  return { ...state, pile: [...pile, word], wordsOfTurn: withWordOfTurn(state.wordsOfTurn, word, false) };
}

export function tickTurn(state: StateOfOutOfTime): StateOfOutOfTime {
  if (state.phase !== 'guessing') return state;
  const secondsLeft = state.secondsLeft - 1;
  if (secondsLeft > 0) return { ...state, secondsLeft };
  const wordsOfTurn = withWordOfTurn(state.wordsOfTurn, state.pile[0], false);
  return { ...state, secondsLeft: 0, wordsOfTurn, phase: 'checking' };
}

function pileWithout(pile: string[], wordToRemove: string): string[] {
  const words: string[] = [];
  for (const word of pile) {
    if (word !== wordToRemove) words.push(word);
  }
  return words;
}

export function correctWord(state: StateOfOutOfTime, position: number): StateOfOutOfTime {
  if (state.phase !== 'checking') return state;
  const { word, isFound } = state.wordsOfTurn[position];
  const pile = isFound ? [...state.pile, word] : pileWithout(state.pile, word);
  return { ...state, pile, wordsOfTurn: state.wordsOfTurn.with(position, { word, isFound: !isFound }) };
}

export function pointsOfTurn(state: StateOfOutOfTime): number {
  let points = 0;
  for (const { isFound } of state.wordsOfTurn) {
    if (isFound) points += 1;
  }
  return points;
}

export function isRoundFinished(state: StateOfOutOfTime): boolean {
  return state.pile.length === 0;
}

export function validateTurn(state: StateOfOutOfTime, random: () => number): StateOfOutOfTime {
  if (state.phase !== 'checking') return state;
  const indexOfTeam = indexOfTeamInTurn(state.indexOfTurn);
  const points = state.points.with(indexOfTeam, state.points[indexOfTeam] + pointsOfTurn(state));
  const next = { ...state, points, wordsOfTurn: [], indexOfTurn: state.indexOfTurn + 1 };
  if (!isRoundFinished(state)) return { ...next, pile: shuffle(state.pile, random), phase: 'passing' };
  if (state.indexOfRound + 1 >= state.countOfRounds) return { ...next, phase: 'finished' };
  return { ...next, indexOfRound: state.indexOfRound + 1, pile: shuffle(state.words, random), phase: 'announcing' };
}
