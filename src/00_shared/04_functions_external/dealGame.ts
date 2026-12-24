import type { GameOfPlay, GameOfRoles } from '@/00_shared/01_types/game.ts';
import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { readSavedNamesSeen, writeSavedNamesSeen } from '@/00_shared/04_functions_external/storageOfNamesSeen.ts';

export function dealGame(
  game: GameOfRoles | GameOfPlay,
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions
): Round | null {
  const namesSeen = readSavedNamesSeen(game.id, language);
  if (game.kind === 'play') {
    const namesSeenAfter = game.startPlay(countOfPlayers, language, options, namesSeen, randomNumber);
    writeSavedNamesSeen(game.id, language, namesSeenAfter);
    return null;
  }
  const round = game.dealRound(countOfPlayers, language, options, namesSeen, randomNumber);
  writeSavedNamesSeen(game.id, language, round.namesSeenAfter);
  return round;
}
