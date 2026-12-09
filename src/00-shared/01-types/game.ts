import type { Round } from '@/00-shared/01-types/round.ts';

export interface Game {
  name: string;
  dealRound: (countOfPlayers: number, random: () => number) => Round;
}
