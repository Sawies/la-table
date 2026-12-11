import { expect, test } from 'bun:test';
import {
  kickBodiesOfSpace,
  makeFieldOfSpace,
  maximumOrbitOf,
  moveStarOfSpaceTo,
  stepFieldOfSpace,
} from '@/00_shared/03_functions_pure/space.ts';

const MIDDLE = () => 0.5;
const SECONDS_PER_FRAME = 1 / 24;

test('a field of space starts with bodies around a star in the middle', () => {
  const field = makeFieldOfSpace(400, 800, MIDDLE);
  expect(field.bodies.length).toBe(6);
  expect(field.star).toEqual({ x: 200, y: 400 });
});

test('bodies stay near the star for a long time', () => {
  let field = makeFieldOfSpace(400, 800, MIDDLE);
  for (let frame = 0; frame < 24 * 20; frame++) field = stepFieldOfSpace(field, SECONDS_PER_FRAME);
  for (const body of field.bodies) {
    const distance = Math.hypot(body.x - field.star.x, body.y - field.star.y);
    expect(Number.isFinite(distance)).toBe(true);
    expect(distance).toBeLessThan(maximumOrbitOf(field) * 2);
  }
});

test('trails never grow past their limit', () => {
  let field = makeFieldOfSpace(400, 800, MIDDLE);
  for (let frame = 0; frame < 60; frame++) field = stepFieldOfSpace(field, SECONDS_PER_FRAME);
  expect(field.bodies[0].trail.length).toBe(26);
});

test('the star glides to the tapped place', () => {
  const field = moveStarOfSpaceTo(makeFieldOfSpace(400, 800, MIDDLE), 100, 100);
  const later = stepFieldOfSpace(field, SECONDS_PER_FRAME);
  expect(later.star.x).toBeLessThan(200);
  expect(later.star.y).toBeLessThan(400);
});

test('a kick changes the speed of every body', () => {
  const field = makeFieldOfSpace(400, 800, MIDDLE);
  const kicked = kickBodiesOfSpace(field, MIDDLE);
  for (let position = 0; position < field.bodies.length; position++) {
    expect(kicked.bodies[position].velocityX).not.toBe(field.bodies[position].velocityX);
  }
});
