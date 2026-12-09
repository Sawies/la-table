import { create } from 'zustand';
import type { NameOfScreen } from '@/00-shared/01-types/nameOfScreen.ts';
import type { Round } from '@/00-shared/01-types/round.ts';
import { DEFAULT_COUNT_OF_PLAYERS, MINIMUM_COUNT_OF_PLAYERS } from '@/00-shared/02-constants/players.ts';
import {
  nameOfPlayerByDefault,
  namesOfPlayersByDefault,
  namesOfPlayersFilledIn,
} from '@/00-shared/03-functions-pure/namesOfPlayers.ts';
import {
  readSavedNamesOfPlayers,
  writeSavedNamesOfPlayers,
} from '@/00-shared/04-functions-external/storageOfPlayers.ts';

interface StoreOfTable {
  namesOfPlayers: string[];
  indexOfGame: number;
  screen: NameOfScreen;
  round: Round | null;
  indexOfPlayer: number;
  renamePlayer: (position: number, name: string) => void;
  addPlayer: () => void;
  removePlayer: (position: number) => void;
  chooseGame: (indexOfGame: number) => void;
  startRound: (round: Round) => void;
  revealCard: () => void;
  passToNextPlayer: () => void;
  backToSetup: () => void;
}

export const useStoreOfTable = create<StoreOfTable>((set) => ({
  namesOfPlayers: readSavedNamesOfPlayers() ?? namesOfPlayersByDefault(DEFAULT_COUNT_OF_PLAYERS),
  indexOfGame: 0,
  screen: 'setup',
  round: null,
  indexOfPlayer: 0,

  renamePlayer: (position, name) => set((store) => ({ namesOfPlayers: store.namesOfPlayers.with(position, name) })),

  addPlayer: () =>
    set((store) => ({
      namesOfPlayers: [...store.namesOfPlayers, nameOfPlayerByDefault(store.namesOfPlayers.length)],
    })),

  removePlayer: (position) =>
    set((store) => {
      if (store.namesOfPlayers.length <= MINIMUM_COUNT_OF_PLAYERS) return store;
      return { namesOfPlayers: store.namesOfPlayers.toSpliced(position, 1) };
    }),

  chooseGame: (indexOfGame) => set({ indexOfGame }),

  startRound: (round) =>
    set((store) => {
      const namesOfPlayers = namesOfPlayersFilledIn(store.namesOfPlayers);
      writeSavedNamesOfPlayers(namesOfPlayers);
      return { namesOfPlayers, round, screen: 'pass', indexOfPlayer: 0 };
    }),

  revealCard: () => set({ screen: 'reveal' }),

  passToNextPlayer: () =>
    set((store) => {
      const indexOfNextPlayer = store.indexOfPlayer + 1;
      if (indexOfNextPlayer >= store.namesOfPlayers.length) return { screen: 'end' };
      return { indexOfPlayer: indexOfNextPlayer, screen: 'pass' };
    }),

  backToSetup: () => set({ screen: 'setup', round: null }),
}));
