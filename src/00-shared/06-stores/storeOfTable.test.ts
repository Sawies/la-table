import { expect, test } from 'bun:test';
import { useStoreOfTable } from '@/00-shared/06-stores/storeOfTable.ts';
import { roundOfInsider } from '@/01-game-insider/03-functions-pure/roundOfInsider.ts';

test('une manche passe de joueur en joueur, puis finit', () => {
  const store = useStoreOfTable.getState();
  const countOfPlayers = store.namesOfPlayers.length;
  store.startRound(roundOfInsider(countOfPlayers, () => 0.5));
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

test('on ne descend jamais sous 4 joueurs', () => {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    useStoreOfTable.getState().removePlayer(0);
  }
  expect(useStoreOfTable.getState().namesOfPlayers.length).toBe(4);
});
