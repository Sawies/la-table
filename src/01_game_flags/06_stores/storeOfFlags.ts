import { create } from 'zustand';
import type { Language } from '@/00_shared/01_types/language.ts';
import type { StateOfFlags } from '@/01_game_flags/01_types/stateOfFlags.ts';
import {
  flagsToGuess,
  goToNextFlag,
  guessLetter,
  makeStateOfFlags,
  skipFlag,
} from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';

interface StoreOfFlags {
  state: StateOfFlags | null;
  guess: (letter: string) => void;
  skip: () => void;
  goToNext: () => void;
}

export const useStoreOfFlags = create<StoreOfFlags>((set) => ({
  state: null,
  guess: (letter) => set((store) => (store.state === null ? store : { state: guessLetter(store.state, letter) })),
  skip: () => set((store) => (store.state === null ? store : { state: skipFlag(store.state) })),
  goToNext: () => set((store) => (store.state === null ? store : { state: goToNextFlag(store.state) })),
}));

export function startFlags(
  countOfPlayers: number,
  language: Language,
  namesSeen: string[],
  random: () => number
): string[] {
  const { picks, namesSeen: namesSeenAfter } = flagsToGuess(language, namesSeen, random);
  useStoreOfFlags.setState({ state: makeStateOfFlags(countOfPlayers, picks) });
  return namesSeenAfter;
}
