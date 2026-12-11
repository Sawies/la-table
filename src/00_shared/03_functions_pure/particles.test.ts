import { expect, test } from 'bun:test';
import { makeParticle, moveParticle, pushParticleAway } from '@/00_shared/03_functions_pure/particles.ts';

const WIDTH = 400;
const HEIGHT = 800;
const MIDDLE = () => 0.5;

test('a new particle starts at rest, inside the screen', () => {
  const particle = makeParticle(WIDTH, HEIGHT, MIDDLE);
  expect(particle.x).toBe(200);
  expect(particle.y).toBe(400);
  expect(particle.speedX).toBe(particle.restSpeedX);
  expect(particle.opacity).toBe(particle.restOpacity);
});

test('a particle drifts upward and remembers where it was', () => {
  const particle = makeParticle(WIDTH, HEIGHT, MIDDLE);
  const moved = moveParticle(particle, 1, WIDTH, HEIGHT, MIDDLE);
  expect(moved.y).toBeLessThan(particle.y);
  expect(moved.previousY).toBe(particle.y);
});

test('a particle leaving through the top comes back through the bottom', () => {
  const particle = { ...makeParticle(WIDTH, HEIGHT, MIDDLE), y: -3 };
  const moved = moveParticle(particle, 1, WIDTH, HEIGHT, MIDDLE);
  expect(moved.y).toBeGreaterThan(HEIGHT);
  expect(moved.previousY).toBe(moved.y);
});

test('a tap pushes a near particle away, lights it up, and leaves a far one alone', () => {
  const particle = makeParticle(WIDTH, HEIGHT, MIDDLE);
  const pushed = pushParticleAway(particle, particle.x + 10, particle.y);
  expect(pushed.speedX).toBeLessThan(particle.speedX);
  expect(pushed.opacity).toBe(1);
  expect(pushed.sizeBoost).toBeGreaterThan(0);
  expect(pushParticleAway(particle, particle.x + 1000, particle.y)).toBe(particle);
});

test('a pushed particle calms down over time', () => {
  const pushed = pushParticleAway(makeParticle(WIDTH, HEIGHT, MIDDLE), 190, 400);
  const calmer = moveParticle(pushed, 1, WIDTH, HEIGHT, MIDDLE);
  expect(calmer.sizeBoost).toBeLessThan(pushed.sizeBoost);
  expect(calmer.opacity).toBeLessThan(pushed.opacity);
});
