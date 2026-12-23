import { create } from 'zustand';
import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import type { StateOfFlags } from '@/01_game_flags/01_types/stateOfFlags.ts';
import {
  flagsToGuess,
  goToNextFlag,
  makeStateOfFlags,
  showLetter,
  skipFlag,
  tickFlag,
  toggleSolver,
} from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';

interface StoreOfFlags {
  state: StateOfFlags | null;
  tick: () => void;
  showLetter: () => void;
  toggleSolver: (indexOfPlayer: number) => void;
  skip: () => void;
  goToNext: () => void;
}

export const useStoreOfFlags = create<StoreOfFlags>((set) => ({
  state: null,
  tick: () => set((store) => (store.state === null ? store : { state: tickFlag(store.state, randomNumber) })),
  showLetter: () => set((store) => (store.state === null ? store : { state: showLetter(store.state, randomNumber) })),
  toggleSolver: (indexOfPlayer) =>
    set((store) => (store.state === null ? store : { state: toggleSolver(store.state, indexOfPlayer) })),
  skip: () => set((store) => (store.state === null ? store : { state: skipFlag(store.state) })),
  goToNext: () => set((store) => (store.state === null ? store : { state: goToNextFlag(store.state) })),
}));

export function startFlags(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): string[] {
  const { picks, namesSeen: namesSeenAfter } = flagsToGuess(language, options.countOfFlags, namesSeen, random);
  const { secondsBetweenHints, multiplierOfLastFlag, isZoomed } = options;
  useStoreOfFlags.setState({
    state: makeStateOfFlags(countOfPlayers, picks, secondsBetweenHints, multiplierOfLastFlag, isZoomed === 1),
  });
  return namesSeenAfter;
}
