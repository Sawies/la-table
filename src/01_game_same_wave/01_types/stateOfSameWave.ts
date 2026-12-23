import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';

export type PhaseOfSameWave = 'passing' | 'looking' | 'guessing' | 'revealed' | 'finished';

export interface ScaleOfOpposites {
  left: string;
  right: string;
}

export interface ZoneOfTarget {
  from: number;
  to: number;
  points: number;
}

export interface StateOfSameWave {
  turns: TurnOfPlayer[];
  scales: ScaleOfOpposites[];
  targets: number[];
  widthOfZone: number;
  indexOfTurn: number;
  positionOfNeedle: number;
  pointsOfTurns: number[];
  phase: PhaseOfSameWave;
}
