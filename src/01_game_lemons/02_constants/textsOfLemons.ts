import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';
import english from '@/01_game_lemons/02_constants/texts/english.json';
import french from '@/01_game_lemons/02_constants/texts/french.json';

export const TEXTS_OF_LEMONS: Record<Language, TextsOfGame> = { english, french };
