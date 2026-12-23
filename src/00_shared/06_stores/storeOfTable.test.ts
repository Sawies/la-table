import { expect, test } from 'bun:test';
import { DEFAULT_NAME_OF_BACKGROUND } from '@/00_shared/02_constants/backgrounds.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { roundOfInsider } from '@/01_game_insider/03_functions_pure/roundOfInsider.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_INSIDER, undefined);

test('a round goes from player to player, then ends', () => {
  const store = useStoreOfTable.getState();
  const countOfPlayers = store.namesOfPlayers.length;
  store.startRound(roundOfInsider(countOfPlayers, store.language, OPTIONS, [], () => 0.5));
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

test('a new round starts from the first turn', () => {
  const store = useStoreOfTable.getState();
  store.goToNextTurn();
  expect(useStoreOfTable.getState().indexOfTurn).toBe(1);
  store.startRound(roundOfInsider(4, 'english', OPTIONS, [], () => 0.5));
  expect(useStoreOfTable.getState().indexOfTurn).toBe(0);
  store.backToSetup();
});

test('the table never goes below the seats of the game', () => {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    useStoreOfTable.getState().freeSeat(0, 2);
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
  useStoreOfTable.getState().startRound(roundOfInsider(4, 'english', OPTIONS, [], () => 0.5));
  useStoreOfTable.getState().backToSetup();
  expect(useStoreOfTable.getState().indexOfPanel).toBe(1);
});

test('particles is the background when nothing was chosen', () => {
  expect(DEFAULT_NAME_OF_BACKGROUND).toBe('particles');
});
