import { expect, test } from 'bun:test';
import { colorsOfWater, makeFieldOfWater, stepFieldOfWater, tapWater } from '@/00_shared/03_functions_pure/water.ts';
import { swimFish } from '@/00_shared/03_functions_pure/fishOfWater.ts';
import { dropOnWaves, makeWaves, propagateWaves } from '@/00_shared/03_functions_pure/waves.ts';

const MIDDLE = () => 0.5;

test('calm water stays calm', () => {
  const waves = propagateWaves(makeWaves(10, 10));
  expect(waves.current.every((value) => value === 0)).toBe(true);
});

test('a drop makes the water move around it', () => {
  const dropped = dropOnWaves(makeWaves(20, 20), 10, 10, 250);
  expect(dropped.current[10 * 20 + 10]).toBeLessThan(0);
  const moved = propagateWaves(dropped);
  expect(moved.current[10 * 20 + 11]).not.toBe(0);
});

test('a drop on the edge stays inside the grid', () => {
  const dropped = dropOnWaves(makeWaves(5, 5), 0, 0, 250);
  expect(dropped.current.length).toBe(25);
});

test('a tap adds a crumb and energy, then the energy fades', () => {
  const field = tapWater(makeFieldOfWater(400, 800, MIDDLE), 200, 300);
  expect(field.crumbs.length).toBe(1);
  expect(field.energyOfRipples).toBeGreaterThan(0);
  const later = stepFieldOfWater(field, 10);
  expect(later.energyOfRipples).toBeLessThan(field.energyOfRipples);
  expect(later.crumbs.length).toBe(0);
});

test('a fish that reaches a crumb eats it and grows', () => {
  const field = makeFieldOfWater(400, 800, MIDDLE);
  const fish = { ...field.fish[0], x: 100, y: 100 };
  const crumb = { x: 100, y: 100, seconds: 0 };
  const result = swimFish(fish, [crumb], 0.001, 400, 800);
  expect(result.crumbs.length).toBe(0);
  expect(result.fish.scale).toBeGreaterThan(1);
});

test('colors of water mix the page color, the accent and teal', () => {
  const colors = colorsOfWater({ red: 10, green: 10, blue: 10 }, { red: 200, green: 0, blue: 0 });
  expect(colors.highlight.red).toBeGreaterThan(200);
  expect(colors.water.green).toBe(88);
});
