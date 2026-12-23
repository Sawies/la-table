import { create } from 'zustand';
import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { orderFromRandomPlayer, turnsOfPlayers } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import type { StateOfSameWave } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import { makeStateOfSameWave, scalesToPlay } from '@/01_game_same_wave/03_functions_pure/stateOfSameWave.ts';

interface StoreOfSameWave {
  state: StateOfSameWave | null;
  change: (nextOf: (state: StateOfSameWave) => StateOfSameWave) => void;
}

export const useStoreOfSameWave = create<StoreOfSameWave>((set) => ({
  state: null,
  change: (nextOf) => set((store) => (store.state === null ? store : { state: nextOf(store.state) })),
}));

export function startSameWave(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): string[] {
  const turns = turnsOfPlayers(orderFromRandomPlayer(countOfPlayers, random), options.countOfLaps);
  const { picks, namesSeen: namesSeenAfter } = scalesToPlay(language, turns.length, namesSeen, random);
  useStoreOfSameWave.setState({ state: makeStateOfSameWave(turns, picks, options.widthOfZone, random) });
  return namesSeenAfter;
}
