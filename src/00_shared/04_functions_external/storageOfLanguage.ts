import { KEY_OF_SAVED_LANGUAGE } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { Language } from '@/00_shared/01_types/language.ts';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';

export function readSavedLanguage(): Language | null {
  try {
    const savedText = localStorage.getItem(KEY_OF_SAVED_LANGUAGE);
    for (const language of LANGUAGES) {
      if (language === savedText) return language;
    }
    return null;
  } catch {
    return null;
  }
}

export function writeSavedLanguage(language: Language): void {
  try {
    localStorage.setItem(KEY_OF_SAVED_LANGUAGE, language);
  } catch {
    return;
  }
}
