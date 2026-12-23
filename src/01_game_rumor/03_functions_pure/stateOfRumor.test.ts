import { expect, test } from 'bun:test';
import type { RumorToWrite, StateOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import {
  accuseAuthor,
  authorsNotAccused,
  choosePiece,
  countOfAuthorsFound,
  goToNextRumor,
  makeStateOfRumor,
  readRumor,
  seeChoices,
  startAccusing,
} from '@/01_game_rumor/03_functions_pure/stateOfRumor.ts';

const RUMOR: RumorToWrite = {
  indexOfStar: 0,
  parts: [
    { kind: 'shout', indexOfAuthor: 1, choices: ['Hey!', 'Ho!'] },
    { kind: 'action', indexOfAuthor: 2, choices: ['singing', 'flying'] },
    { kind: 'place', indexOfAuthor: 3, choices: ['in bed', 'at sea'] },
  ],
};

function rumorWritten(): StateOfRumor {
  let state = makeStateOfRumor([RUMOR, RUMOR], 4);
  for (const text of ['Hey!', 'flying', 'at sea']) {
    state = choosePiece(seeChoices(state), text);
  }
  return state;
}

test('the phone goes to each author, then to the star', () => {
  const first = choosePiece(seeChoices(makeStateOfRumor([RUMOR], 4)), 'Ho!');
  expect(first.phase).toBe('passing');
  expect(first.indexOfPart).toBe(1);
  expect(rumorWritten().phase).toBe('calling');
});

test('the rumor is read in the order of the story, not in the order of the authors', () => {
  const { pieces } = rumorWritten();
  expect(pieces.map((piece) => piece.text)).toEqual(['at sea', 'flying', 'Hey!']);
  expect(pieces.map((piece) => piece.indexOfAuthor)).toEqual([3, 2, 1]);
});

test('the last author is accused without a tap', () => {
  const accusing = startAccusing(readRumor(rumorWritten()));
  const next = accuseAuthor(accusing, 3);
  expect(next.phase).toBe('accusing');
  expect(authorsNotAccused(next)).toEqual([1, 2]);
  const revealed = accuseAuthor(next, 2);
  expect(revealed.phase).toBe('revealed');
  expect(revealed.accusations).toEqual([3, 2, 1]);
  expect(countOfAuthorsFound(revealed)).toBe(3);
  expect(revealed.points).toEqual([3, 0, 0, 0]);
});

test('an author who was not found wins the point', () => {
  const revealed = accuseAuthor(accuseAuthor(startAccusing(readRumor(rumorWritten())), 3), 1);
  expect(countOfAuthorsFound(revealed)).toBe(1);
  expect(revealed.points).toEqual([1, 1, 1, 0]);
});

test('the next rumor starts clean and keeps the points, then the game ends', () => {
  const revealed = accuseAuthor(accuseAuthor(startAccusing(readRumor(rumorWritten())), 3), 1);
  const next = goToNextRumor(revealed);
  expect(next).toEqual({ ...makeStateOfRumor([RUMOR, RUMOR], 4), indexOfRumor: 1, points: [1, 1, 1, 0] });
  expect(goToNextRumor({ ...next, phase: 'revealed' }).phase).toBe('finished');
});
