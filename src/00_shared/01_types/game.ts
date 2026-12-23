import type { Language } from '@/00_shared/01_types/language.ts';
import type { OptionOfGame, ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import type { StageOfGame } from '@/00_shared/01_types/stageOfGame.ts';
import type { TextsOfGame, TextsOfGameOfRoles } from '@/00_shared/01_types/textsOfGame.ts';

interface GameOfAnyKind {
  id: string;
  emoji: string;
  accentHue: number;
  stage?: StageOfGame;
  minimumCountOfPlayers: number;
  options: OptionOfGame[];
  texts: Record<Language, TextsOfGame>;
}

export interface GameOfRoles extends GameOfAnyKind {
  kind: 'roles';
  texts: Record<Language, TextsOfGameOfRoles>;
  rolesInPlay: (language: Language, options: ValuesOfOptions, countOfPlayers: number) => RoleInPlay[];
  dealRound: (
    countOfPlayers: number,
    language: Language,
    options: ValuesOfOptions,
    namesSeen: string[],
    random: () => number
  ) => Round;
}

export interface GameOfPlay extends GameOfAnyKind {
  kind: 'play';
  startPlay: (
    countOfPlayers: number,
    language: Language,
    options: ValuesOfOptions,
    namesSeen: string[],
    random: () => number
  ) => string[];
}

export type Game = GameOfRoles | GameOfPlay;
