import { create } from 'zustand';
import type { GameOfPlay, GameOfRoles } from '@/00_shared/01_types/game.ts';
import type { Language } from '@/00_shared/01_types/language.ts';
import type { NameOfBackground } from '@/00_shared/01_types/nameOfBackground.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { NameOfScreen } from '@/00_shared/01_types/nameOfScreen.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { DEFAULT_NAME_OF_BACKGROUND } from '@/00_shared/02_constants/backgrounds.ts';
import { DEFAULT_COUNT_OF_PLAYERS, MINIMUM_COUNT_OF_PLAYERS } from '@/00_shared/02_constants/players.ts';
import { INDEX_OF_PANEL_OF_GAMES } from '@/00_shared/02_constants/rail.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import {
  namesWithFreeSeat,
  namesWithRegular,
  namesWithSeatsUpTo,
  regularsWithPlayers,
} from '@/00_shared/03_functions_pure/regulars.ts';
import { dealGame } from '@/00_shared/04_functions_external/dealGame.ts';
import { readLanguageOfBrowser } from '@/00_shared/04_functions_external/languageOfPage.ts';
import { readSavedIdOfGame, writeSavedIdOfGame } from '@/00_shared/04_functions_external/storageOfGame.ts';
import { readSavedBackground, writeSavedBackground } from '@/00_shared/04_functions_external/storageOfBackground.ts';
import { readSavedLanguage, writeSavedLanguage } from '@/00_shared/04_functions_external/storageOfLanguage.ts';
import { readSavedOptions, writeSavedOptions } from '@/00_shared/04_functions_external/storageOfOptions.ts';
import { changeScreenSmoothly } from '@/00_shared/04_functions_external/changeScreenSmoothly.ts';
import { keepSavedData } from '@/00_shared/04_functions_external/keepSavedData.ts';
import {
  readSavedNamesOfPlayers,
  readSavedRegulars,
  writeSavedNamesOfPlayers,
  writeSavedRegulars,
} from '@/00_shared/04_functions_external/storageOfPlayers.ts';

interface StoreOfTable {
  language: Language;
  background: NameOfBackground;
  namesOfPlayers: string[];
  regulars: string[];
  idOfGame: string;
  optionsOfGames: Record<string, ValuesOfOptions>;
  indexOfPanel: number;
  indexOfLastPanelInView: number;
  screen: NameOfScreen;
  gameInPlay: GameOfRoles | GameOfPlay | null;
  countOfRoundsStarted: number;
  round: Round | null;
  indexOfPlayer: number;
  chooseLanguage: (language: Language) => void;
  chooseBackground: (background: NameOfBackground) => void;
  renamePlayer: (position: number, name: string) => void;
  addPlayer: () => void;
  seatPlayersUpTo: (countOfSeats: number) => void;
  freeSeat: (position: number) => void;
  seatRegular: (name: string) => void;
  forgetRegular: (name: string) => void;
  chooseGame: (idOfGame: string) => void;
  chooseOption: (idOfGame: string, idOfOption: string, value: number) => void;
  choosePanel: (indexOfPanel: number) => void;
  noticeLastPanelInView: (indexOfPanel: number) => void;
  startGame: (game: GameOfRoles | GameOfPlay) => void;
  revealCard: () => void;
  passToNextPlayer: () => void;
  backToSetup: () => void;
  backToGames: () => void;
}

function saveNames(namesOfPlayers: string[]): { namesOfPlayers: string[] } {
  writeSavedNamesOfPlayers(namesOfPlayers);
  return { namesOfPlayers };
}

function saveRegulars(regulars: string[]): { regulars: string[] } {
  writeSavedRegulars(regulars);
  void keepSavedData();
  return { regulars };
}

export const useStoreOfTable = create<StoreOfTable>((set, get) => ({
  language: readSavedLanguage() ?? readLanguageOfBrowser(),
  namesOfPlayers: readSavedNamesOfPlayers() ?? Array<string>(DEFAULT_COUNT_OF_PLAYERS).fill(''),
  regulars: readSavedRegulars() ?? [],
  background: readSavedBackground() ?? DEFAULT_NAME_OF_BACKGROUND,
  idOfGame: readSavedIdOfGame() ?? '',
  optionsOfGames: readSavedOptions() ?? {},
  indexOfPanel: INDEX_OF_PANEL_OF_GAMES,
  indexOfLastPanelInView: INDEX_OF_PANEL_OF_GAMES,
  screen: 'setup',
  gameInPlay: null,
  countOfRoundsStarted: 0,
  round: null,
  indexOfPlayer: 0,

  chooseLanguage: (language) => {
    writeSavedLanguage(language);
    set({ language });
  },

  chooseBackground: (background) => {
    writeSavedBackground(background);
    set({ background });
  },

  renamePlayer: (position, name) => set((store) => saveNames(store.namesOfPlayers.with(position, name))),

  addPlayer: () => set((store) => saveNames([...store.namesOfPlayers, ''])),

  seatPlayersUpTo: (countOfSeats) => set((store) => saveNames(namesWithSeatsUpTo(store.namesOfPlayers, countOfSeats))),

  freeSeat: (position) =>
    set((store) => saveNames(namesWithFreeSeat(store.namesOfPlayers, position, MINIMUM_COUNT_OF_PLAYERS))),

  seatRegular: (name) => set((store) => saveNames(namesWithRegular(store.namesOfPlayers, name))),

  forgetRegular: (name) => set((store) => saveRegulars(store.regulars.filter((regular) => regular !== name))),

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

  noticeLastPanelInView: (indexOfPanel) => set({ indexOfLastPanelInView: indexOfPanel }),

  startGame: (game) => {
    set((store) => saveRegulars(regularsWithPlayers(store.regulars, store.namesOfPlayers)));
    changeScreenSmoothly('to_game', () => {
      const { namesOfPlayers, language, optionsOfGames, countOfRoundsStarted } = get();
      const options = valuesOfOptionsCompleted(game.options, optionsOfGames[game.id]);
      const round = dealGame(game, namesOfPlayers.length, language, options);
      const screen = game.kind === 'roles' ? 'pass' : 'play';
      set({ gameInPlay: game, countOfRoundsStarted: countOfRoundsStarted + 1, round, screen, indexOfPlayer: 0 });
    });
  },

  revealCard: () => set({ screen: 'reveal' }),

  passToNextPlayer: () =>
    set((store) => {
      const indexOfNextPlayer = store.indexOfPlayer + 1;
      if (indexOfNextPlayer >= store.namesOfPlayers.length) return { screen: 'end' };
      return { indexOfPlayer: indexOfNextPlayer, screen: 'pass' };
    }),

  backToSetup: () => changeScreenSmoothly('to_setup', () => set({ screen: 'setup', round: null })),

  backToGames: () =>
    changeScreenSmoothly('to_setup', () =>
      set({ screen: 'setup', round: null, indexOfPanel: INDEX_OF_PANEL_OF_GAMES })
    ),
}));
