export type PhaseOfOutOfTime = 'teams' | 'announcing' | 'passing' | 'guessing' | 'checking' | 'finished';

export interface WordOfTurn {
  word: string;
  isFound: boolean;
}

export interface StateOfOutOfTime {
  words: string[];
  teams: number[][];
  points: number[];
  countOfRounds: number;
  secondsOfTurn: number;
  indexOfRound: number;
  indexOfTurn: number;
  pile: string[];
  wordsOfTurn: WordOfTurn[];
  secondsLeft: number;
  phase: PhaseOfOutOfTime;
}
