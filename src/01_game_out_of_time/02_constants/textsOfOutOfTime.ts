import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfOutOfTime } from '@/01_game_out_of_time/01_types/textsOfOutOfTime.ts';
import english from '@/01_game_out_of_time/02_constants/texts/english.json';
import french from '@/01_game_out_of_time/02_constants/texts/french.json';

export const TEXTS_OF_OUT_OF_TIME: Record<Language, TextsOfOutOfTime> = { english, french };
