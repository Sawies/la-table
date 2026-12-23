import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';

export function orderFromRandomPlayer(countOfPlayers: number, random: () => number): number[] {
  const indexOfFirst = Math.floor(random() * countOfPlayers);
  const order: number[] = [];
  for (let position = 0; position < countOfPlayers; position += 1) {
    order.push((indexOfFirst + position) % countOfPlayers);
  }
  return order;
}

export function orderFromPlayerWithWord(orderOfPlayers: number[], cards: RoleCard[]): number[] {
  const positionOfFirst = orderOfPlayers.findIndex((indexOfPlayer) => cards[indexOfPlayer].secretWord !== null);
  return [...orderOfPlayers.slice(positionOfFirst), ...orderOfPlayers.slice(0, positionOfFirst)];
}

export function turnsWithOneMoreLap(turns: TurnOfPlayer[]): TurnOfPlayer[] {
  const countOfLaps = (turns.at(-1)?.countOfLaps ?? 0) + 1;
  const allTurns: TurnOfPlayer[] = [];
  const turnsOfNewLap: TurnOfPlayer[] = [];
  for (const turn of turns) {
    allTurns.push({ ...turn, countOfLaps });
    if (turn.lap === 1) turnsOfNewLap.push({ ...turn, lap: countOfLaps, countOfLaps });
  }
  return [...allTurns, ...turnsOfNewLap];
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
