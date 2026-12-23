import type { Language } from '@/00_shared/01_types/language.ts';
import english from '@/00_shared/02_constants/topics/english.json';
import french from '@/00_shared/02_constants/topics/french.json';

export const TOPICS_OF_TABLE: Record<Language, string[]> = { english, french };
