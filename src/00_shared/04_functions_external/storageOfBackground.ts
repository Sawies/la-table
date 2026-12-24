import { KEY_OF_SAVED_BACKGROUND } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { NameOfBackground } from '@/00_shared/01_types/nameOfBackground.ts';
import { NAMES_OF_BACKGROUNDS } from '@/00_shared/02_constants/backgrounds.ts';
import { readSavedText, writeSavedText } from '@/00_shared/04_functions_external/storageOfTexts.ts';

export function readSavedBackground(): NameOfBackground | null {
  const savedText = readSavedText(KEY_OF_SAVED_BACKGROUND);
  return NAMES_OF_BACKGROUNDS.find((name) => name === savedText) ?? null;
}

export function writeSavedBackground(name: NameOfBackground): void {
  writeSavedText(KEY_OF_SAVED_BACKGROUND, name);
}
