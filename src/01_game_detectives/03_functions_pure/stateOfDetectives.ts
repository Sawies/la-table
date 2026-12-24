import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';

export function makeStateOfDetectives(turns: TurnOfPlayer[], hands: string[][]): StateOfDetectives {
  return {
    phase: 'choosing',
    turns,
    hands,
    picturesPlayed: [],
    indexOfTurn: 0,
    indexOfExplanation: 0,
    indexOfAccused: null,
  };
}

export function playPicture(state: StateOfDetectives, positionInHand: number): StateOfDetectives {
  if (state.phase !== 'choosing') return state;
  const { indexOfPlayer } = state.turns[state.indexOfTurn];
  const picture = state.hands[state.indexOfTurn][positionInHand];
  return { ...state, phase: 'showing', picturesPlayed: [...state.picturesPlayed, { indexOfPlayer, picture }] };
}

function goToNextTurn(state: StateOfDetectives): StateOfDetectives {
  const indexOfNextTurn = state.indexOfTurn + 1;
  if (indexOfNextTurn >= state.turns.length) return { ...state, phase: 'explaining' };
  return { ...state, phase: 'choosing', indexOfTurn: indexOfNextTurn };
}

export function goToNextPicture(state: StateOfDetectives): StateOfDetectives {
  if (state.phase !== 'showing') return state;
  return goToNextTurn(state);
}

export function playOwnCard(state: StateOfDetectives): StateOfDetectives {
  if (state.phase !== 'choosing') return state;
  return goToNextTurn(state);
}

export function goToNextExplanation(state: StateOfDetectives, countOfPlayers: number): StateOfDetectives {
  if (state.phase !== 'explaining') return state;
  const indexOfNextExplanation = state.indexOfExplanation + 1;
  if (indexOfNextExplanation >= countOfPlayers) return { ...state, phase: 'voting' };
  return { ...state, indexOfExplanation: indexOfNextExplanation };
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
