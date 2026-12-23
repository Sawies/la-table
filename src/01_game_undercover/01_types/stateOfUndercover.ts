import type { IdOfRoleOfUndercover } from '@/01_game_undercover/01_types/textsOfUndercover.ts';

export type WinnersOfUndercover = 'players' | 'intruders' | 'guesser';

export interface StateOfUndercover {
  roles: IdOfRoleOfUndercover[];
  phase: 'clue' | 'vote' | 'guess' | 'roleShown' | 'finished';
  lap: number;
  playersLeft: number[];
  indexOfTurn: number;
  indexOfPlayerOut: number | null;
  winners: WinnersOfUndercover | null;
}
