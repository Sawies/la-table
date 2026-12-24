import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';

export function makeStateOfDetectives(turns: TurnOfPlayer[], hands: string[][]): StateOfDetectives {
  return {
    phase: hands.length === 0 ? 'placing' : 'choosing',
    turns,
    hands,
    picturesPlayed: [],
    indexOfTurn: 0,
    indexOfAccused: null,
  };
}

export function playPicture(state: StateOfDetectives, positionInHand: number): StateOfDetectives {
  if (state.phase !== 'choosing') return state;
  const { indexOfPlayer } = state.turns[state.indexOfTurn];
  const picture = state.hands[state.indexOfTurn][positionInHand];
  return { ...state, phase: 'showing', picturesPlayed: [...state.picturesPlayed, { indexOfPlayer, picture }] };
}

export function goToNextPicture(state: StateOfDetectives): StateOfDetectives {
  if (state.phase !== 'showing') return state;
  const indexOfNextTurn = state.indexOfTurn + 1;
  if (indexOfNextTurn >= state.turns.length) return { ...state, phase: 'voting' };
  return { ...state, phase: 'choosing', indexOfTurn: indexOfNextTurn };
}

export function finishPlacing(state: StateOfDetectives): StateOfDetectives {
  if (state.phase !== 'placing') return state;
  return { ...state, phase: 'voting' };
}

export function accuse(state: StateOfDetectives, indexOfAccused: number | null): StateOfDetectives {
  if (state.phase !== 'voting') return state;
  return { ...state, phase: 'finished', indexOfAccused };
}

export function picturesOfPlayer(state: StateOfDetectives, indexOfPlayer: number): string[] {
  const pictures: string[] = [];
  for (const picturePlayed of state.picturesPlayed) {
    if (picturePlayed.indexOfPlayer === indexOfPlayer) pictures.push(picturePlayed.picture);
  }
  return pictures;
}

export function arePlayersRight(state: StateOfDetectives, cards: RoleCard[], nameOfPlayer: string): boolean {
  if (state.indexOfAccused === null) return cards.every((card) => card.trueRole === nameOfPlayer);
  return cards[state.indexOfAccused].trueRole !== nameOfPlayer;
}

export function secretWordOfPlayers(cards: RoleCard[], nameOfPlayer: string): string {
  for (const card of cards) {
    if (card.trueRole === nameOfPlayer && card.secretWord !== null) return card.secretWord;
  }
  return '';
}
