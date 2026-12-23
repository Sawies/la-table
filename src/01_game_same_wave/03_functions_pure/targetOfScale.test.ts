import { expect, test } from 'bun:test';
import { pointsOfNeedle, randomTarget, zonesOfTarget } from '@/01_game_same_wave/03_functions_pure/targetOfScale.ts';

test('the closer the needle, the more points', () => {
  expect(pointsOfNeedle(50, 50, 8)).toBe(4);
  expect(pointsOfNeedle(54, 50, 8)).toBe(4);
  expect(pointsOfNeedle(55, 50, 8)).toBe(3);
  expect(pointsOfNeedle(38, 50, 8)).toBe(3);
  expect(pointsOfNeedle(70, 50, 8)).toBe(2);
  expect(pointsOfNeedle(71, 50, 8)).toBe(0);
});

test('a tiny target is harder to reach', () => {
  expect(pointsOfNeedle(54, 50, 4)).toBe(3);
  expect(pointsOfNeedle(61, 50, 4)).toBe(0);
});

test('the zones are drawn from the widest to the center, and never leave the scale', () => {
  expect(zonesOfTarget(50, 8)).toEqual([
    { from: 30, to: 70, points: 2 },
    { from: 38, to: 62, points: 3 },
    { from: 46, to: 54, points: 4 },
  ]);
  expect(zonesOfTarget(5, 8)[0].from).toBe(0);
  expect(zonesOfTarget(95, 8)[0].to).toBe(100);
});

test('the zones and the points tell the same story', () => {
  for (const zone of zonesOfTarget(40, 12)) {
    expect(pointsOfNeedle(zone.to, 40, 12)).toBe(zone.points);
    expect(pointsOfNeedle(zone.from, 40, 12)).toBe(zone.points);
  }
});

test('a target never touches the ends', () => {
  expect(randomTarget(() => 0)).toBe(5);
  expect(randomTarget(() => 0.9999)).toBe(95);
});
