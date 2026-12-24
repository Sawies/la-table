import { KEY_OF_SAVED_LANGUAGE } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { Language } from '@/00_shared/01_types/language.ts';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { readSavedText, writeSavedText } from '@/00_shared/04_functions_external/storageOfTexts.ts';

export function readSavedLanguage(): Language | null {
  const savedText = readSavedText(KEY_OF_SAVED_LANGUAGE);
  return LANGUAGES.find((language) => language === savedText) ?? null;
}

export function writeSavedLanguage(language: Language): void {
  writeSavedText(KEY_OF_SAVED_LANGUAGE, language);
}
