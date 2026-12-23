import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfSigns } from '@/01_game_signs/01_types/textsOfSigns.ts';
import english from '@/01_game_signs/02_constants/texts/english.json';
import french from '@/01_game_signs/02_constants/texts/french.json';

export const TEXTS_OF_SIGNS: Record<Language, TextsOfSigns> = { english, french };
