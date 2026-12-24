import { expect, test } from 'bun:test';
import { sizeOfGroup, startOfNearestWindow, startOfWindow } from '@/00_shared/03_functions_pure/groupOfPanels.ts';

test('a narrow screen shows one panel', () => {
  expect(sizeOfGroup(390, 390, 2, 0)).toBe(1);
  expect(sizeOfGroup(600, 440, 2, 0)).toBe(1);
  expect(sizeOfGroup(100, 440, 2, 0)).toBe(1);
});

test('a wide screen shows several panels, never more than there are', () => {
  expect(sizeOfGroup(900, 440, 3, 0)).toBe(2);
  expect(sizeOfGroup(1400, 440, 2, 0)).toBe(2);
  expect(sizeOfGroup(900, 440, 3, 16)).toBe(2);
});

test('an unmeasured panel counts as one', () => {
  expect(sizeOfGroup(900, 0, 3, 0)).toBe(1);
});

test('the group centers on the focus and stays inside the panels', () => {
  expect(startOfWindow(0, 2, 4)).toBe(0);
  expect(startOfWindow(1, 3, 5)).toBe(0);
  expect(startOfWindow(2, 3, 5)).toBe(1);
  expect(startOfWindow(4, 2, 5)).toBe(3);
  expect(startOfWindow(3, 1, 5)).toBe(3);
});

test('two panels side by side keep the one on the left of the focus', () => {
  expect(startOfWindow(0, 2, 3)).toBe(0);
  expect(startOfWindow(1, 2, 3)).toBe(0);
  expect(startOfWindow(2, 2, 3)).toBe(1);
});

test('one panel on screen: the panel in view changes halfway through a swipe', () => {
  const lefts = [0, 400, 800];
  expect(startOfNearestWindow(lefts, 0, 1)).toBe(0);
  expect(startOfNearestWindow(lefts, 190, 1)).toBe(0);
  expect(startOfNearestWindow(lefts, 210, 1)).toBe(1);
  expect(startOfNearestWindow(lefts, 610, 1)).toBe(2);
  expect(startOfNearestWindow(lefts, 900, 1)).toBe(2);
});

test('several panels on screen: the group never starts too far on the right', () => {
  const lefts = [0, 400, 800];
  expect(startOfNearestWindow(lefts, 390, 2)).toBe(1);
  expect(startOfNearestWindow(lefts, 800, 2)).toBe(1);
  expect(startOfNearestWindow(lefts, 800, 3)).toBe(0);
});
