import type { KindOfPiece } from '@/01_game_rumor/01_types/kindOfPiece.ts';

export type PhaseOfRumor = 'passing' | 'choosing' | 'calling' | 'reading' | 'accusing' | 'revealed' | 'finished';

export interface PartOfRumor {
  kind: KindOfPiece;
  indexOfAuthor: number;
  choices: string[];
}

export interface RumorToWrite {
  indexOfStar: number;
  parts: PartOfRumor[];
}

export interface PieceOfRumor {
  kind: KindOfPiece;
  text: string;
  indexOfAuthor: number;
}

export interface StateOfRumor {
  rumors: RumorToWrite[];
  points: number[];
  indexOfRumor: number;
  indexOfPart: number;
  textsChosen: string[];
  pieces: PieceOfRumor[];
  accusations: number[];
  phase: PhaseOfRumor;
}
