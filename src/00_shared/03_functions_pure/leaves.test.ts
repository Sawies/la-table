import { expect, test } from 'bun:test';
import type { FieldOfLeaves } from '@/00_shared/01_types/fieldOfLeaves.ts';
import {
  easeOutBack,
  makeFieldOfLeaves,
  scatterLeavesAt,
  stepFieldOfLeaves,
  zigzag,
} from '@/00_shared/03_functions_pure/leaves.ts';

const MIDDLE = () => 0.5;

function fieldWithOneLeafAboutToLand(): FieldOfLeaves {
  const field = makeFieldOfLeaves(240, 800, MIDDLE);
  const leaf = { ...field.leaves[0], x: 100, y: 799, velocityY: 40 };
  return { ...field, leaves: [leaf] };
}

test('the zigzag goes back and forth between -1 and 1', () => {
  expect(zigzag(0)).toBe(-1);
  expect(zigzag(0.25)).toBe(0);
  expect(zigzag(0.5)).toBe(1);
  expect(zigzag(0.75)).toBe(0);
});

test('the landing starts at nothing and ends at the rest place', () => {
  expect(easeOutBack(0)).toBeCloseTo(0);
  expect(easeOutBack(1)).toBeCloseTo(1);
});

test('leaves fall down', () => {
  const field = makeFieldOfLeaves(240, 800, MIDDLE);
  const later = stepFieldOfLeaves(field, 1);
  expect(later.leaves[0].y).toBeGreaterThan(field.leaves[0].y);
});

test('a leaf that reaches the ground lands and raises its pile', () => {
  const later = stepFieldOfLeaves(fieldWithOneLeafAboutToLand(), 0.5);
  expect(later.leaves[0].isLanded).toBe(true);
  expect(Math.max(...later.heightsOfPiles)).toBeGreaterThan(0);
});

test('a tap blows landed leaves away and lowers the pile', () => {
  const landed = stepFieldOfLeaves(fieldWithOneLeafAboutToLand(), 0.5);
  const blown = scatterLeavesAt(landed, landed.leaves[0].x, landed.leaves[0].y, MIDDLE);
  expect(blown.leaves[0].isLanded).toBe(false);
  expect(blown.leaves[0].velocityY).toBeLessThan(0);
  expect(Math.max(...blown.heightsOfPiles)).toBe(0);
});

test('a tap far away changes nothing', () => {
  const field = makeFieldOfLeaves(240, 800, MIDDLE);
  const blown = scatterLeavesAt(field, 5000, 5000, MIDDLE);
  expect(blown.leaves).toEqual(field.leaves);
});
