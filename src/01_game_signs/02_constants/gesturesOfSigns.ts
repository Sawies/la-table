import type { Language } from '@/00_shared/01_types/language.ts';
import english from '@/01_game_signs/02_constants/gestures/english.json';
import french from '@/01_game_signs/02_constants/gestures/french.json';

export const GESTURES_OF_SIGNS: Record<Language, string[]> = { english, french };
