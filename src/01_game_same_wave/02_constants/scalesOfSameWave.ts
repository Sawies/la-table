import type { Language } from '@/00_shared/01_types/language.ts';
import type { ScaleOfOpposites } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import english from '@/01_game_same_wave/02_constants/scales/english.json';
import french from '@/01_game_same_wave/02_constants/scales/french.json';

export const SCALES_OF_SAME_WAVE: Record<Language, ScaleOfOpposites[]> = { english, french };
