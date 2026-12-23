import type { Language } from '@/00_shared/01_types/language.ts';
import type { PairOfWords } from '@/01_game_undercover/01_types/pairOfWords.ts';
import english from '@/01_game_undercover/02_constants/pairs/english.json';
import french from '@/01_game_undercover/02_constants/pairs/french.json';

export const PAIRS_OF_UNDERCOVER: Record<Language, PairOfWords[]> = { english, french };
