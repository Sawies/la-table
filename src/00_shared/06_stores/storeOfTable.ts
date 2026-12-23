import { create } from 'zustand';
import type { Language } from '@/00_shared/01_types/language.ts';
import type { NameOfBackground } from '@/00_shared/01_types/nameOfBackground.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { NameOfScreen } from '@/00_shared/01_types/nameOfScreen.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { DEFAULT_NAME_OF_BACKGROUND } from '@/00_shared/02_constants/backgrounds.ts';
import { DEFAULT_COUNT_OF_PLAYERS, MINIMUM_COUNT_OF_PLAYERS } from '@/00_shared/02_constants/players.ts';
import { turnsWithOneMoreLap } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import { readLanguageOfBrowser } from '@/00_shared/04_functions_external/languageOfPage.ts';
import { readSavedIdOfGame, writeSavedIdOfGame } from '@/00_shared/04_functions_external/storageOfGame.ts';
import { readSavedBackground, writeSavedBackground } from '@/00_shared/04_functions_external/storageOfBackground.ts';
import { readSavedLanguage, writeSavedLanguage } from '@/00_shared/04_functions_external/storageOfLanguage.ts';
import { readSavedOptions, writeSavedOptions } from '@/00_shared/04_functions_external/storageOfOptions.ts';
import {
  readSavedNamesOfPlayers,
  writeSavedNamesOfPlayers,
} from '@/00_shared/04_functions_external/storageOfPlayers.ts';

interface StoreOfTable {
  language: Language;
  background: NameOfBackground;
  namesOfPlayers: string[];
  idOfGame: string;
  optionsOfGames: Record<string, ValuesOfOptions>;
  indexOfPanel: number;
  screen: NameOfScreen;
  round: Round | null;
  indexOfPlayer: number;
  indexOfTurn: number;
  chooseLanguage: (language: Language) => void;
  chooseBackground: (background: NameOfBackground) => void;
  renamePlayer: (position: number, name: string) => void;
  addPlayer: () => void;
  removePlayer: (position: number) => void;
  chooseGame: (idOfGame: string) => void;
  chooseOption: (idOfGame: string, idOfOption: string, value: number) => void;
  choosePanel: (indexOfPanel: number) => void;
  startRound: (round: Round) => void;
  startPlay: () => void;
  revealCard: () => void;
  passToNextPlayer: () => void;
  goToNextTurn: () => void;
  playOneMoreLap: () => void;
  backToSetup: () => void;
}

export const useStoreOfTable = create<StoreOfTable>((set) => ({
  language: readSavedLanguage() ?? readLanguageOfBrowser(),
  namesOfPlayers: readSavedNamesOfPlayers() ?? Array<string>(DEFAULT_COUNT_OF_PLAYERS).fill(''),
  background: readSavedBackground() ?? DEFAULT_NAME_OF_BACKGROUND,
  idOfGame: readSavedIdOfGame() ?? '',
  optionsOfGames: readSavedOptions() ?? {},
  indexOfPanel: 0,
  screen: 'setup',
  round: null,
  indexOfPlayer: 0,
  indexOfTurn: 0,

  chooseLanguage: (language) => {
    writeSavedLanguage(language);
    set({ language });
  },

  chooseBackground: (background) => {
    writeSavedBackground(background);
    set({ background });
  },

  renamePlayer: (position, name) => set((store) => ({ namesOfPlayers: store.namesOfPlayers.with(position, name) })),

  addPlayer: () => set((store) => ({ namesOfPlayers: [...store.namesOfPlayers, ''] })),

  removePlayer: (position) =>
    set((store) => {
      if (store.namesOfPlayers.length <= MINIMUM_COUNT_OF_PLAYERS) return store;
      return { namesOfPlayers: store.namesOfPlayers.toSpliced(position, 1) };
    }),

  chooseGame: (idOfGame) => {
    writeSavedIdOfGame(idOfGame);
    set({ idOfGame });
  },

  chooseOption: (idOfGame, idOfOption, value) =>
    set((store) => {
      const valuesOfGame = { ...store.optionsOfGames[idOfGame], [idOfOption]: value };
      const optionsOfGames = { ...store.optionsOfGames, [idOfGame]: valuesOfGame };
      writeSavedOptions(optionsOfGames);
      return { optionsOfGames };
    }),

  choosePanel: (indexOfPanel) => set({ indexOfPanel }),

  startRound: (round) =>
    set((store) => {
      writeSavedNamesOfPlayers(store.namesOfPlayers);
      return { round, screen: 'pass', indexOfPlayer: 0, indexOfTurn: 0 };
    }),

  startPlay: () =>
    set((store) => {
      writeSavedNamesOfPlayers(store.namesOfPlayers);
      return { round: null, screen: 'play', indexOfPlayer: 0 };
    }),

  revealCard: () => set({ screen: 'reveal' }),

  passToNextPlayer: () =>
    set((store) => {
      const indexOfNextPlayer = store.indexOfPlayer + 1;
      if (indexOfNextPlayer >= store.namesOfPlayers.length) return { screen: 'end' };
      return { indexOfPlayer: indexOfNextPlayer, screen: 'pass' };
    }),

  goToNextTurn: () => set((store) => ({ indexOfTurn: store.indexOfTurn + 1 })),

  playOneMoreLap: () =>
    set((store) => {
      if (store.round === null) return store;
      return { round: { ...store.round, turns: turnsWithOneMoreLap(store.round.turns) } };
    }),

  backToSetup: () => set({ screen: 'setup', round: null }),
}));
