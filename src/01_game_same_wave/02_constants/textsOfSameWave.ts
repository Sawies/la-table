import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfSameWave } from '@/01_game_same_wave/01_types/textsOfSameWave.ts';
import english from '@/01_game_same_wave/02_constants/texts/english.json';
import french from '@/01_game_same_wave/02_constants/texts/french.json';

export const TEXTS_OF_SAME_WAVE: Record<Language, TextsOfSameWave> = { english, french };
