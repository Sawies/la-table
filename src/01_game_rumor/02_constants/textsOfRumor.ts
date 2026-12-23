import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfRumor } from '@/01_game_rumor/01_types/textsOfRumor.ts';
import english from '@/01_game_rumor/02_constants/texts/english.json';
import french from '@/01_game_rumor/02_constants/texts/french.json';

export const TEXTS_OF_RUMOR: Record<Language, TextsOfRumor> = { english, french };
