import { KEY_OF_SAVED_GAME } from '@/00_shared/00_meta/keysOfStorage.ts';

export function readSavedIdOfGame(): string | null {
  try {
    return localStorage.getItem(KEY_OF_SAVED_GAME);
  } catch {
    return null;
  }
}

export function writeSavedIdOfGame(idOfGame: string): void {
  try {
    localStorage.setItem(KEY_OF_SAVED_GAME, idOfGame);
  } catch {
    return;
  }
}
