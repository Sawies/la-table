import { expect, test } from 'bun:test';
import { indexOfNearestPanel } from '@/00_shared/03_functions_pure/indexOfNearestPanel.ts';

test('the panel under the middle of the screen wins', () => {
  expect(indexOfNearestPanel(0, 400, 3)).toBe(0);
  expect(indexOfNearestPanel(190, 400, 3)).toBe(0);
  expect(indexOfNearestPanel(210, 400, 3)).toBe(1);
  expect(indexOfNearestPanel(800, 400, 3)).toBe(2);
});

test('the index stays inside the panels', () => {
  expect(indexOfNearestPanel(-50, 400, 3)).toBe(0);
  expect(indexOfNearestPanel(5000, 400, 3)).toBe(2);
  expect(indexOfNearestPanel(100, 0, 3)).toBe(0);
});
