import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { StateOfUndercover, WinnersOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import type { IdOfRoleOfUndercover, TextsOfUndercover } from '@/01_game_undercover/01_types/textsOfUndercover.ts';

export function rolesOfCards(cards: RoleCard[], texts: TextsOfUndercover): IdOfRoleOfUndercover[] {
  const roles: IdOfRoleOfUndercover[] = [];
  for (const card of cards) {
    if (card.trueRole === texts.roles.withoutWord.name) roles.push('withoutWord');
    else if (card.trueRole === texts.roles.wrongWord.name) roles.push('wrongWord');
    else roles.push('player');
  }
  return roles;
}

export function makeStateOfUndercover(roles: IdOfRoleOfUndercover[], orderOfPlayers: number[]): StateOfUndercover {
  return {
    roles,
    phase: 'vote',
    lap: 1,
    playersLeft: orderOfPlayers,
    indexOfPlayerOut: null,
    winners: null,
  };
}

function winnersAmong(playersLeft: number[], roles: IdOfRoleOfUndercover[]): WinnersOfUndercover | null {
  let countWithTheWord = 0;
  for (const indexOfPlayer of playersLeft) {
    if (roles[indexOfPlayer] === 'player') countWithTheWord += 1;
  }
  if (countWithTheWord === playersLeft.length) return 'players';
  if (countWithTheWord <= 1) return 'intruders';
  return null;
}

function startNextLap(state: StateOfUndercover): StateOfUndercover {
  return { ...state, phase: 'vote', lap: state.lap + 1, indexOfPlayerOut: null };
}

export function keepEveryone(state: StateOfUndercover): StateOfUndercover {
  if (state.phase !== 'vote') return state;
  const winners = winnersAmong(state.playersLeft, state.roles);
  if (winners !== null) return { ...state, phase: 'finished', winners };
  return startNextLap(state);
}

export function eliminatePlayer(state: StateOfUndercover, indexOfPlayerOut: number): StateOfUndercover {
  if (state.phase !== 'vote') return state;
  const playersLeft = state.playersLeft.filter((indexOfPlayer) => indexOfPlayer !== indexOfPlayerOut);
  const winners = winnersAmong(playersLeft, state.roles);
  const phase = state.roles[indexOfPlayerOut] === 'withoutWord' ? 'guess' : 'roleShown';
  return { ...state, phase, playersLeft, indexOfPlayerOut, winners };
}

export function goOn(state: StateOfUndercover): StateOfUndercover {
  if (state.phase !== 'roleShown' && state.phase !== 'guess') return state;
  if (state.winners !== null) return { ...state, phase: 'finished' };
  return startNextLap(state);
}

export function winWithRightGuess(state: StateOfUndercover): StateOfUndercover {
  if (state.phase !== 'guess') return state;
  return { ...state, phase: 'finished', winners: 'guesser' };
}

export function indexesOfWinners(state: StateOfUndercover): number[] {
  if (state.winners === null) return [];
  if (state.winners === 'guesser') return state.indexOfPlayerOut === null ? [] : [state.indexOfPlayerOut];
  const indexes: number[] = [];
  for (const [indexOfPlayer, role] of state.roles.entries()) {
    const hasTheWord = role === 'player';
    if (hasTheWord === (state.winners === 'players')) indexes.push(indexOfPlayer);
  }
  return indexes;
}
