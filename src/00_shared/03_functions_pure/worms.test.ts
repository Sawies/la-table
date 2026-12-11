import { expect, test } from 'bun:test';
import type { FieldOfWorms } from '@/00_shared/01_types/fieldOfWorms.ts';
import { addAppleAt, makeFieldOfWorms, stepFieldOfWorms } from '@/00_shared/03_functions_pure/worms.ts';
import { SECONDS_BETWEEN_MOVES } from '@/00_shared/02_constants/worms.ts';

const MIDDLE = () => 0.5;

function fieldWithOneWormAndAppleAhead(kind: 'red' | 'green'): FieldOfWorms {
  const field = makeFieldOfWorms(20, 20, MIDDLE);
  const worm = field.worms[0];
  const head = worm.body[0];
  return {
    ...field,
    worms: [worm],
    apples: [{ x: head.x + 1, y: head.y, secondsLeft: 5, kind }],
    secondsBeforeNextApple: 100,
  };
}

test('a field starts with three worms of three cells and no apple', () => {
  const field = makeFieldOfWorms(20, 20, MIDDLE);
  expect(field.worms.length).toBe(3);
  expect(field.worms[0].body.length).toBe(3);
  expect(field.apples.length).toBe(0);
});

test('a worm moves one cell forward after the time of a move', () => {
  const field = { ...makeFieldOfWorms(20, 20, MIDDLE), secondsBeforeNextApple: 100 };
  const headBefore = field.worms[0].body[0];
  const moved = stepFieldOfWorms(field, SECONDS_BETWEEN_MOVES, MIDDLE);
  const headAfter = moved.worms[0].body[0];
  expect(Math.abs(headAfter.x - headBefore.x) + Math.abs(headAfter.y - headBefore.y)).toBe(1);
});

test('a worm that eats a red apple grows by one cell', () => {
  const field = fieldWithOneWormAndAppleAhead('red');
  const moved = stepFieldOfWorms(field, SECONDS_BETWEEN_MOVES, () => 0);
  expect(moved.worms[0].body.length).toBe(4);
  expect(moved.apples.length).toBe(0);
});

test('a worm that eats a green apple shrinks by one cell', () => {
  const field = fieldWithOneWormAndAppleAhead('green');
  const moved = stepFieldOfWorms(field, SECONDS_BETWEEN_MOVES, () => 0);
  expect(moved.worms[0].body.length).toBe(2);
});

test('a worm leaving one side comes back on the other side', () => {
  const field = makeFieldOfWorms(10, 10, () => 0.99);
  const headBefore = field.worms[0].body[0];
  expect(headBefore.x).toBe(9);
  const moved = stepFieldOfWorms({ ...field, secondsBeforeNextApple: 100 }, SECONDS_BETWEEN_MOVES, () => 0.99);
  expect(moved.worms[0].body[0].x).toBe(0);
});

test('a tap adds an apple only on a free cell', () => {
  const field = makeFieldOfWorms(20, 20, MIDDLE);
  const head = field.worms[0].body[0];
  expect(addAppleAt(field, head.x, head.y)).toBe(field);
  expect(addAppleAt(field, 0, 0).apples.length).toBe(1);
});

test('an apple disappears when its time is over', () => {
  const field = { ...makeFieldOfWorms(20, 20, MIDDLE), secondsBeforeNextApple: 100 };
  const withApple = addAppleAt(field, 0, 0);
  const later = stepFieldOfWorms(withApple, 9, MIDDLE);
  expect(later.apples.length).toBe(0);
});
