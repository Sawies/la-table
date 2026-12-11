import type { Language } from '@/00_shared/01_types/language.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface Game {
  emoji: string;
  accentHue: number;
  texts: Record<Language, TextsOfGame>;
  dealRound: (countOfPlayers: number, language: Language, random: () => number) => Round;
}
