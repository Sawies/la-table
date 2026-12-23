import { expect, test } from 'bun:test';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { PIECES_OF_RUMOR } from '@/01_game_rumor/02_constants/piecesOfRumor.ts';
import { KINDS_IN_ORDER } from '@/01_game_rumor/02_constants/rulesOfRumor.ts';
import { authorsOfRumor, kindsOfRumor, rumorsToWrite } from '@/01_game_rumor/03_functions_pure/rumorsToWrite.ts';

const MIDDLE = () => 0.5;

test('every kind of piece has different pieces, enough for the biggest choice', () => {
  for (const language of LANGUAGES) {
    for (const kind of KINDS_IN_ORDER) {
      const pieces = PIECES_OF_RUMOR[language][kind];
      expect(new Set(pieces).size).toBe(pieces.length);
      expect(pieces.length).toBeGreaterThanOrEqual(15);
    }
  }
});

test('a rumor always says where and what', () => {
  expect(kindsOfRumor(2, MIDDLE)).toEqual(['place', 'action']);
  expect(new Set(kindsOfRumor(8, MIDDLE)).size).toBe(8);
});

test('the star never writes, the others go around the table', () => {
  expect(authorsOfRumor(1, 4, MIDDLE)).toEqual([2, 3, 0]);
});

test('a big table keeps one author per kind of piece', () => {
  const authors = authorsOfRumor(0, 12, MIDDLE);
  expect(authors.length).toBe(8);
  expect(authors).not.toContain(0);
});

test('each author has their own kind and their own choices', () => {
  const { rumors, namesSeen } = rumorsToWrite([0, 1, 2, 3, 4], 5, 3, 'french', [], MIDDLE);
  expect(rumors.length).toBe(5);
  for (const { parts, indexOfStar } of rumors) {
    expect(new Set(parts.map((part) => part.kind)).size).toBe(4);
    for (const part of parts) {
      expect(part.indexOfAuthor).not.toBe(indexOfStar);
      expect(new Set(part.choices).size).toBe(3);
    }
  }
  expect(new Set(namesSeen).size).toBe(namesSeen.length);
});

test('a piece already seen waits until the others were dealt', () => {
  const [first, ...others] = PIECES_OF_RUMOR.french.place;
  const { rumors } = rumorsToWrite([0], 3, 2, 'french', others.slice(1), () => 0);
  const part = rumors[0].parts.find(({ kind }) => kind === 'place');
  expect(part?.choices).toEqual([first, others[0]]);
});
