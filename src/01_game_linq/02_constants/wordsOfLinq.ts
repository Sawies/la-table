import type { Language } from '@/00_shared/01_types/language.ts';
import english from '@/01_game_linq/02_constants/words/english.json';
import french from '@/01_game_linq/02_constants/words/french.json';

export const WORDS_OF_LINQ: Record<Language, string[]> = { english, french };
