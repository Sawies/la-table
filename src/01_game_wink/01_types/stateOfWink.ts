import type { IdOfRoleOfWink } from '@/01_game_wink/01_types/textsOfWink.ts';

export type WinnersOfWink = 'players' | 'sandmen';

export interface AccusationOfWink {
  accusers: number[];
  indexOfSuspect: number;
  isRight: boolean;
}

export interface StateOfWink {
  phase: 'talk' | 'answer' | 'finished';
  roles: IdOfRoleOfWink[];
  playersAwake: number[];
  lastAccusation: AccusationOfWink | null;
  winners: WinnersOfWink | null;
}
