import { expect, test } from 'bun:test';
import { sizeOfGroup, startOfWindow, canBeLastOnTheRight } from '@/00_shared/03_functions_pure/groupOfPanels.ts';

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

test('one panel on screen: each panel keeps its button', () => {
  for (const indexOfPanel of [0, 1, 2]) {
    expect(canBeLastOnTheRight(indexOfPanel, 1, 1, 3)).toBe(true);
  }
});

test('several panels on screen: only the last one on the right has its button', () => {
  expect(canBeLastOnTheRight(0, 1, 2, 3)).toBe(false);
  expect(canBeLastOnTheRight(1, 1, 2, 3)).toBe(true);
  expect(canBeLastOnTheRight(1, 2, 2, 3)).toBe(false);
  expect(canBeLastOnTheRight(2, 2, 2, 3)).toBe(true);
  expect(canBeLastOnTheRight(1, 1, 3, 3)).toBe(false);
  expect(canBeLastOnTheRight(2, 1, 3, 3)).toBe(true);
});
