import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfWink } from '@/01_game_wink/01_types/textsOfWink.ts';
import english from '@/01_game_wink/02_constants/texts/english.json';
import french from '@/01_game_wink/02_constants/texts/french.json';

export const TEXTS_OF_WINK: Record<Language, TextsOfWink> = { english, french };
