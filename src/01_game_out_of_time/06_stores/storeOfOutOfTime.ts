import { create } from 'zustand';
import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { orderFromRandomPlayer } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import type { StateOfOutOfTime } from '@/01_game_out_of_time/01_types/stateOfOutOfTime.ts';
import { WORDS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/wordsOfOutOfTime.ts';
import { makeStateOfOutOfTime } from '@/01_game_out_of_time/03_functions_pure/stateOfOutOfTime.ts';

interface StoreOfOutOfTime {
  state: StateOfOutOfTime | null;
  change: (nextOf: (state: StateOfOutOfTime) => StateOfOutOfTime) => void;
}

export const useStoreOfOutOfTime = create<StoreOfOutOfTime>((set) => ({
  state: null,
  change: (nextOf) => set((store) => (store.state === null ? store : { state: nextOf(store.state) })),
}));

export function startOutOfTime(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): string[] {
  const words = WORDS_OF_OUT_OF_TIME[language];
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(words, nameOfWord, namesSeen, options.countOfWords, random);
  const orderOfPlayers = orderFromRandomPlayer(countOfPlayers, random);
  useStoreOfOutOfTime.setState({
    state: makeStateOfOutOfTime(orderOfPlayers, picks, options.secondsOfTurn, options.countOfRounds),
  });
  return namesSeenAfter;
}
