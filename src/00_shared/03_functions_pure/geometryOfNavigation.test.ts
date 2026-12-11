import { expect, test } from 'bun:test';
import {
  clamp,
  fractionalCenterOfPanels,
  fractionalStartOfWindow,
  indexesCovered,
  snappedStartOfWindow,
  spanOfPill,
} from '@/00_shared/03_functions_pure/geometryOfNavigation.ts';

const CENTERS = [200, 640, 1080];

test('clamp keeps a value between two bounds', () => {
  expect(clamp(5, 0, 3)).toBe(3);
  expect(clamp(-1, 0, 3)).toBe(0);
  expect(clamp(2, 0, 3)).toBe(2);
});

test('the visible middle gives a fractional panel index', () => {
  expect(fractionalCenterOfPanels(CENTERS, 100, 0)).toBe(0);
  expect(fractionalCenterOfPanels(CENTERS, 420, 0)).toBe(0.5);
  expect(fractionalCenterOfPanels(CENTERS, 640, 0)).toBe(1);
  expect(fractionalCenterOfPanels(CENTERS, 2000, 0)).toBe(2);
});

test('with fewer than two panels the fallback wins', () => {
  expect(fractionalCenterOfPanels([200], 500, 0)).toBe(0);
});

test('the group start follows the center, whole or fractional', () => {
  expect(fractionalStartOfWindow(1.5, 2, 4)).toBe(1);
  expect(fractionalStartOfWindow(0.25, 2, 4)).toBe(0);
  expect(snappedStartOfWindow(1.4, 1, 3)).toBe(1);
  expect(snappedStartOfWindow(2, 2, 3)).toBe(1);
});

test('covered indexes are the panels inside the group', () => {
  expect(indexesCovered(1, 2, 4)).toEqual([1, 2]);
  expect(indexesCovered(0.4, 1, 4)).toEqual([0]);
  expect(indexesCovered(9, 2, 4)).toEqual([2, 3]);
});

test('the pill spans the covered items and slides between them', () => {
  const lefts = [0, 100, 200];
  const rights = [100, 200, 300];
  expect(spanOfPill(lefts, rights, 0, 1)).toEqual({ left: 0, width: 100 });
  expect(spanOfPill(lefts, rights, 0.5, 1)).toEqual({ left: 50, width: 100 });
  expect(spanOfPill(lefts, rights, 1, 2)).toEqual({ left: 100, width: 200 });
  expect(spanOfPill([], [], 0, 1)).toBeNull();
});
