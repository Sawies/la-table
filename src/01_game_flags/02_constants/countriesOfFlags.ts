import type { Language } from '@/00_shared/01_types/language.ts';
import type { FlagToGuess } from '@/01_game_flags/01_types/stateOfFlags.ts';
import english from '@/01_game_flags/02_constants/countries/english.json';
import french from '@/01_game_flags/02_constants/countries/french.json';

export const COUNTRIES_OF_FLAGS: Record<Language, FlagToGuess[]> = { english, french };
