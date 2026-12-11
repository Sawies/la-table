import { expect, test } from 'bun:test';
import type { Game } from '@/00_shared/01_types/game.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';

function gameWithId(id: string): Game {
  return {
    id,
    kind: 'play',
    minimumCountOfPlayers: 2,
    emoji: '',
    accentHue: 0,
    options: [],
    texts: {} as Game['texts'],
    startPlay: () => [],
  };
}

const GAMES = [gameWithId('first'), gameWithId('second'), gameWithId('third')];

test('a known id gives its place in the list', () => {
  expect(indexOfGameWithId(GAMES, 'third')).toBe(2);
});

test('an unknown id gives the first game', () => {
  expect(indexOfGameWithId(GAMES, 'gone')).toBe(0);
  expect(indexOfGameWithId(GAMES, '')).toBe(0);
});
