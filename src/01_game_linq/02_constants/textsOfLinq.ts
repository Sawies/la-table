import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfLinq } from '@/01_game_linq/01_types/textsOfLinq.ts';
import english from '@/01_game_linq/02_constants/texts/english.json';
import french from '@/01_game_linq/02_constants/texts/french.json';

export const TEXTS_OF_LINQ: Record<Language, TextsOfLinq> = { english, french };
