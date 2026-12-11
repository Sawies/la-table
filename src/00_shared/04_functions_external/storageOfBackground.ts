import { KEY_OF_SAVED_BACKGROUND } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { NameOfBackground } from '@/00_shared/01_types/nameOfBackground.ts';
import { NAMES_OF_BACKGROUNDS } from '@/00_shared/02_constants/backgrounds.ts';

export function readSavedBackground(): NameOfBackground | null {
  try {
    const savedText = localStorage.getItem(KEY_OF_SAVED_BACKGROUND);
    for (const name of NAMES_OF_BACKGROUNDS) {
      if (name === savedText) return name;
    }
    return null;
  } catch {
    return null;
  }
}

export function writeSavedBackground(name: NameOfBackground): void {
  try {
    localStorage.setItem(KEY_OF_SAVED_BACKGROUND, name);
  } catch {
    return;
  }
}
