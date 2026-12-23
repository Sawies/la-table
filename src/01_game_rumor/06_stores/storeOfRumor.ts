import { create } from 'zustand';
import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { orderFromRandomPlayer } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import type { StateOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import { rumorsToWrite } from '@/01_game_rumor/03_functions_pure/rumorsToWrite.ts';
import { makeStateOfRumor } from '@/01_game_rumor/03_functions_pure/stateOfRumor.ts';

interface StoreOfRumor {
  state: StateOfRumor | null;
  change: (nextOf: (state: StateOfRumor) => StateOfRumor) => void;
}

export const useStoreOfRumor = create<StoreOfRumor>((set) => ({
  state: null,
  change: (nextOf) => set((store) => (store.state === null ? store : { state: nextOf(store.state) })),
}));

export function startRumor(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): string[] {
  const order = orderFromRandomPlayer(countOfPlayers, random);
  const stars: number[] = [];
  for (let lap = 0; lap < options.countOfLaps; lap += 1) {
    stars.push(...order);
  }
  const dealt = rumorsToWrite(stars, countOfPlayers, options.countOfChoices, language, namesSeen, random);
  useStoreOfRumor.setState({ state: makeStateOfRumor(dealt.rumors, countOfPlayers) });
  return dealt.namesSeen;
}
