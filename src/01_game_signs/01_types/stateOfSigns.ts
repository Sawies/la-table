export type DuoOfPlayers = [number, number];

export interface CallOfDuo {
  indexOfCaller: number;
  duo: DuoOfPlayers;
  isRight: boolean;
}

export interface StateOfSigns {
  phase: 'talk' | 'answer' | 'finished';
  duosLeft: DuoOfPlayers[];
  playersLeft: number[];
  callersLeft: number[];
  winners: number[];
  lastCall: CallOfDuo | null;
}
