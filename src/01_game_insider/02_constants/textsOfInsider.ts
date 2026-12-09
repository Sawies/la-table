import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfInsider } from '@/01_game_insider/01_types/textsOfInsider.ts';
import english from '@/01_game_insider/02_constants/texts/english.json';
import french from '@/01_game_insider/02_constants/texts/french.json';

export const TEXTS_OF_INSIDER: Record<Language, TextsOfInsider> = { english, french };
