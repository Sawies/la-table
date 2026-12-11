export type PhaseOfFlags = 'guessing' | 'revealed' | 'finished';

export interface FlagToGuess {
  code: string;
  name: string;
}

export interface SlotOfName {
  character: string;
  isHidden: boolean;
}

export interface StateOfFlags {
  flags: FlagToGuess[];
  indexOfFlag: number;
  lettersTried: string[];
  lives: number[];
  points: number[];
  indexOfPlayer: number;
  indexOfSolver: number | null;
  phase: PhaseOfFlags;
}
