import { expect, test } from 'bun:test';
import { positionOfRail } from '@/00_shared/03_functions_pure/positionOfRail.ts';

test('the position follows the scroll between two panels', () => {
  expect(positionOfRail(0, 400, 2)).toBe(0);
  expect(positionOfRail(100, 400, 2)).toBe(0.25);
  expect(positionOfRail(400, 400, 2)).toBe(1);
});

test('the position stays inside the panels', () => {
  expect(positionOfRail(-30, 400, 2)).toBe(0);
  expect(positionOfRail(900, 400, 2)).toBe(1);
  expect(positionOfRail(100, 0, 2)).toBe(0);
});
