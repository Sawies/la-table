import { KEY_OF_SAVED_GAME } from '@/00_shared/00_meta/keysOfStorage.ts';
import { readSavedText, writeSavedText } from '@/00_shared/04_functions_external/storageOfTexts.ts';

export function readSavedIdOfGame(): string | null {
  return readSavedText(KEY_OF_SAVED_GAME);
}

export function writeSavedIdOfGame(idOfGame: string): void {
  writeSavedText(KEY_OF_SAVED_GAME, idOfGame);
}
