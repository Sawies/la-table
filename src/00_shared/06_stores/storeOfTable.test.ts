import { expect, test } from 'bun:test';
import { DEFAULT_NAME_OF_BACKGROUND } from '@/00_shared/02_constants/backgrounds.ts';
import { INDEX_OF_PANEL_OF_GAMES } from '@/00_shared/02_constants/rail.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { GAMES_OF_TABLE } from '@/99_app/02_constants/gamesOfTable.ts';

function insider() {
  const game = GAMES_OF_TABLE[0];
  if (game.kind !== 'roles') throw new Error('the first game deals roles');
  return game;
}

test('a round goes from player to player, then ends', () => {
  const store = useStoreOfTable.getState();
  const countOfPlayers = store.namesOfPlayers.length;
  store.startGame(insider());
  expect(useStoreOfTable.getState().screen).toBe('pass');

  for (let position = 0; position < countOfPlayers; position += 1) {
    expect(useStoreOfTable.getState().indexOfPlayer).toBe(position);
    useStoreOfTable.getState().revealCard();
    expect(useStoreOfTable.getState().screen).toBe('reveal');
    useStoreOfTable.getState().passToNextPlayer();
  }
  expect(useStoreOfTable.getState().screen).toBe('end');

  useStoreOfTable.getState().backToSetup();
  expect(useStoreOfTable.getState().screen).toBe('setup');
});

test('playing again deals a new round of the same game', () => {
  useStoreOfTable.getState().startGame(insider());
  const countBefore = useStoreOfTable.getState().countOfRoundsStarted;
  useStoreOfTable.getState().startGame(insider());
  expect(useStoreOfTable.getState().countOfRoundsStarted).toBe(countBefore + 1);
  expect(useStoreOfTable.getState().gameInPlay?.id).toBe('insider');
  expect(useStoreOfTable.getState().screen).toBe('pass');
});

test('changing game goes back to the list of games', () => {
  useStoreOfTable.getState().choosePanel(2);
  useStoreOfTable.getState().startGame(insider());
  useStoreOfTable.getState().backToGames();
  expect(useStoreOfTable.getState().screen).toBe('setup');
  expect(useStoreOfTable.getState().indexOfPanel).toBe(INDEX_OF_PANEL_OF_GAMES);
});

test('the table never goes below 2 players', () => {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    useStoreOfTable.getState().freeSeat(0);
  }
  expect(useStoreOfTable.getState().namesOfPlayers.length).toBe(2);
});

test('the chosen language stays chosen', () => {
  useStoreOfTable.getState().chooseLanguage('french');
  expect(useStoreOfTable.getState().language).toBe('french');
  useStoreOfTable.getState().chooseLanguage('english');
  expect(useStoreOfTable.getState().language).toBe('english');
});

test('the chosen background stays chosen', () => {
  useStoreOfTable.getState().chooseBackground('none');
  expect(useStoreOfTable.getState().background).toBe('none');
  useStoreOfTable.getState().chooseBackground('particles');
  expect(useStoreOfTable.getState().background).toBe('particles');
});

test('the chosen panel survives a round', () => {
  useStoreOfTable.getState().choosePanel(1);
  useStoreOfTable.getState().startGame(insider());
  useStoreOfTable.getState().backToSetup();
  expect(useStoreOfTable.getState().indexOfPanel).toBe(1);
});

test('particles is the background when nothing was chosen', () => {
  expect(DEFAULT_NAME_OF_BACKGROUND).toBe('particles');
});
