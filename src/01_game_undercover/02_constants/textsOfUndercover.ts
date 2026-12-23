import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfUndercover } from '@/01_game_undercover/01_types/textsOfUndercover.ts';
import english from '@/01_game_undercover/02_constants/texts/english.json';
import french from '@/01_game_undercover/02_constants/texts/french.json';

export const TEXTS_OF_UNDERCOVER: Record<Language, TextsOfUndercover> = { english, french };
