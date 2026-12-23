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
  secondsBetweenHints: number;
  multiplierOfLastFlag: number;
  isZoomed: boolean;
  indexOfFlag: number;
  lettersShown: string[];
  secondsSinceLetter: number;
  points: number[];
  indexOfSolver: number | null;
  pointsWon: number;
  phase: PhaseOfFlags;
}
