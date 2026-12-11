import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfFlags } from '@/01_game_flags/01_types/textsOfFlags.ts';
import english from '@/01_game_flags/02_constants/texts/english.json';
import french from '@/01_game_flags/02_constants/texts/french.json';

export const TEXTS_OF_FLAGS: Record<Language, TextsOfFlags> = { english, french };
