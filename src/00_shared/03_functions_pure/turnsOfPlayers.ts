import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';

export function orderFromRandomPlayer(countOfPlayers: number, random: () => number): number[] {
  const indexOfFirst = Math.floor(random() * countOfPlayers);
  const order: number[] = [];
  for (let position = 0; position < countOfPlayers; position += 1) {
    order.push((indexOfFirst + position) % countOfPlayers);
  }
  return order;
}

export function turnsOfPlayers(orderOfPlayers: number[], countOfLaps: number): TurnOfPlayer[] {
  const turns: TurnOfPlayer[] = [];
  for (let lap = 1; lap <= countOfLaps; lap += 1) {
    for (const indexOfPlayer of orderOfPlayers) {
      turns.push({ indexOfPlayer, lap, countOfLaps });
    }
  }
  return turns;
}
