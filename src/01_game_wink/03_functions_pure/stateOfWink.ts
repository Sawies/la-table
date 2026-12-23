import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { StateOfWink, WinnersOfWink } from '@/01_game_wink/01_types/stateOfWink.ts';
import type { IdOfRoleOfWink, TextsOfWink } from '@/01_game_wink/01_types/textsOfWink.ts';

export function rolesOfCards(cards: RoleCard[], texts: TextsOfWink): IdOfRoleOfWink[] {
  const roles: IdOfRoleOfWink[] = [];
  for (const card of cards) {
    roles.push(card.trueRole === texts.roles.sandman.name ? 'sandman' : 'player');
  }
  return roles;
}

export function makeStateOfWink(roles: IdOfRoleOfWink[], orderOfPlayers: number[]): StateOfWink {
  return { phase: 'talk', roles, playersAwake: orderOfPlayers, lastAccusation: null, winners: null };
}

function winnersAmong(playersAwake: number[], roles: IdOfRoleOfWink[]): WinnersOfWink | null {
  let countOfSandmen = 0;
  for (const indexOfPlayer of playersAwake) {
    if (roles[indexOfPlayer] === 'sandman') countOfSandmen += 1;
  }
  if (countOfSandmen === 0) return 'players';
  if (playersAwake.length - countOfSandmen <= 1) return 'sandmen';
  return null;
}

function afterFallingAsleep(state: StateOfWink, sleepers: number[]): StateOfWink {
  const playersAwake = state.playersAwake.filter((indexOfPlayer) => !sleepers.includes(indexOfPlayer));
  return { ...state, playersAwake, winners: winnersAmong(playersAwake, state.roles) };
}

export function fallAsleep(state: StateOfWink, indexOfPlayer: number): StateOfWink {
  if (state.phase !== 'talk') return state;
  const next = afterFallingAsleep(state, [indexOfPlayer]);
  return { ...next, phase: next.winners === null ? 'talk' : 'finished' };
}

export function accuse(state: StateOfWink, accusers: number[], indexOfSuspect: number): StateOfWink {
  if (state.phase !== 'talk') return state;
  const isRight = state.roles[indexOfSuspect] === 'sandman';
  const next = afterFallingAsleep(state, isRight ? [indexOfSuspect] : accusers);
  return { ...next, phase: 'answer', lastAccusation: { accusers, indexOfSuspect, isRight } };
}

export function goOn(state: StateOfWink): StateOfWink {
  if (state.phase !== 'answer') return state;
  return { ...state, phase: state.winners === null ? 'talk' : 'finished' };
}

export function indexesOfWinners(state: StateOfWink): number[] {
  if (state.winners === null) return [];
  const roleOfWinners: IdOfRoleOfWink = state.winners === 'players' ? 'player' : 'sandman';
  const indexes: number[] = [];
  for (const [indexOfPlayer, role] of state.roles.entries()) {
    if (role === roleOfWinners) indexes.push(indexOfPlayer);
  }
  return indexes;
}
