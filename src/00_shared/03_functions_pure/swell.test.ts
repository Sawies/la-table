import { expect, test } from 'bun:test';
import {
  addRippleToSwellAt,
  energyOfSwell,
  makeFieldOfSwell,
  pointsOfLayerOfSwell,
  stepFieldOfSwell,
} from '@/00_shared/03_functions_pure/swell.ts';

test('the swell moves on its own', () => {
  const field = makeFieldOfSwell(400, 800);
  const later = stepFieldOfSwell(field, 1);
  expect(later.layers[0].progress).toBeGreaterThan(field.layers[0].progress);
});

test('a layer is drawn from one side of the screen to the other', () => {
  const field = makeFieldOfSwell(400, 800);
  const points = pointsOfLayerOfSwell(field, field.layers[0]);
  expect(points[0].x).toBeLessThan(0);
  expect(points[points.length - 1].x).toBeGreaterThan(400);
});

test('a tap lifts the water at the tapped place', () => {
  const field = makeFieldOfSwell(400, 800);
  const tapped = addRippleToSwellAt(field, 200);
  const before = pointsOfLayerOfSwell(field, field.layers[0]);
  const after = pointsOfLayerOfSwell(tapped, tapped.layers[0]);
  const middle = before.findIndex((point) => point.x === 200);
  expect(after[middle].y).toBeLessThan(before[middle].y);
});

test('a tap gives energy that fades away', () => {
  const tapped = stepFieldOfSwell(addRippleToSwellAt(makeFieldOfSwell(400, 800), 200), 0.5);
  expect(energyOfSwell(tapped)).toBeGreaterThan(1);
  const later = stepFieldOfSwell(tapped, 3);
  expect(energyOfSwell(later)).toBe(1);
  expect(later.ripples.length).toBe(0);
});

test('only eight ripples stay at the same time', () => {
  let field = makeFieldOfSwell(400, 800);
  for (let tap = 0; tap < 12; tap++) field = addRippleToSwellAt(field, tap * 10);
  expect(field.ripples.length).toBe(8);
});
