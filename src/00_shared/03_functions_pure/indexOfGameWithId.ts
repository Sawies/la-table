import type { Game } from '@/00_shared/01_types/game.ts';

export function indexOfGameWithId(games: Game[], idOfGame: string): number {
  for (let index = 0; index < games.length; index++) {
    if (games[index].id === idOfGame) return index;
  }
  return 0;
}
