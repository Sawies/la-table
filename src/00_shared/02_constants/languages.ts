import type { Language } from '@/00_shared/01_types/language.ts';

export const LANGUAGES: Language[] = ['english', 'french'];
export const DEFAULT_LANGUAGE: Language = 'english';
export const TAGS_OF_LANGUAGES: Record<Language, string> = { english: 'en', french: 'fr' };
