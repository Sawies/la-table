import { expect, test } from 'bun:test';
import { addLightningAt, makeBoltPath, makeFieldOfRain, stepFieldOfRain } from '@/00_shared/03_functions_pure/rain.ts';

const MIDDLE = () => 0.5;

test('a field of rain starts with drops above the screen and no lightning', () => {
  const field = makeFieldOfRain(400, 800, MIDDLE);
  expect(field.drops.length).toBeGreaterThan(0);
  expect(field.bolts.length).toBe(0);
});

test('drops fall down', () => {
  const field = makeFieldOfRain(400, 800, MIDDLE);
  const later = stepFieldOfRain(field, 0.1, MIDDLE);
  expect(later.drops[0].y).toBeGreaterThan(field.drops[0].y);
});

test('a bolt path starts and ends where asked', () => {
  const path = makeBoltPath({ x: 10, y: 0 }, { x: 50, y: 300 }, 1, MIDDLE);
  expect(path[0]).toEqual({ x: 10, y: 0 });
  expect(path[path.length - 1]).toEqual({ x: 50, y: 300 });
  expect(path.length).toBe(17);
});

test('a tap makes a bolt and a flash, which fade away', () => {
  const field = addLightningAt(makeFieldOfRain(400, 800, MIDDLE), 200, 300, MIDDLE);
  expect(field.bolts.length).toBe(1);
  expect(field.flashes.length).toBe(1);
  const later = stepFieldOfRain(field, 1, MIDDLE);
  expect(later.bolts.length).toBe(0);
  expect(later.flashes.length).toBe(0);
});

test('only two bolts stay at the same time', () => {
  let field = makeFieldOfRain(400, 800, MIDDLE);
  for (let tap = 0; tap < 5; tap++) field = addLightningAt(field, 200, 300, MIDDLE);
  expect(field.bolts.length).toBe(2);
});
