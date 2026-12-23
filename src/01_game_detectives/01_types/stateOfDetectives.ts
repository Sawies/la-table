import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';

export interface PicturePlayed {
  indexOfPlayer: number;
  picture: string;
}

export interface StateOfDetectives {
  phase: 'choosing' | 'showing' | 'explaining' | 'voting' | 'finished';
  turns: TurnOfPlayer[];
  hands: string[][];
  picturesPlayed: PicturePlayed[];
  indexOfTurn: number;
  indexOfExplanation: number;
  indexOfAccused: number | null;
}
