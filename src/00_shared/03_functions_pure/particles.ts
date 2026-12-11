import type { Particle } from '@/00_shared/01_types/particle.ts';
import { FORCE_OF_PUSH, RADIUS_OF_PUSH, RETURN_TO_REST_PER_SECOND } from '@/00_shared/02_constants/particles.ts';

export function makeParticle(width: number, height: number, random: () => number): Particle {
  const x = random() * width;
  const y = random() * height;
  const restSpeedX = (random() - 0.5) * 6;
  const restSpeedY = -4 - random() * 10;
  return {
    x,
    y,
    previousX: x,
    previousY: y,
    size: 1 + random() * 2.2,
    opacity: 0.2 + random() * 0.5,
    speedX: restSpeedX,
    speedY: restSpeedY,
    restSpeedX,
    restSpeedY,
  };
}

export function pushParticleAway(particle: Particle, fromX: number, fromY: number): Particle {
  const distanceX = particle.x - fromX;
  const distanceY = particle.y - fromY;
  const distance = Math.hypot(distanceX, distanceY);
  if (distance > RADIUS_OF_PUSH) return particle;

  const force = (1 - distance / RADIUS_OF_PUSH) * FORCE_OF_PUSH;
  return {
    ...particle,
    speedX: particle.speedX + (distanceX / (distance + 1)) * force,
    speedY: particle.speedY + (distanceY / (distance + 1)) * force,
  };
}

export function moveParticle(
  particle: Particle,
  seconds: number,
  width: number,
  height: number,
  random: () => number
): Particle {
  const ease = Math.min(1, RETURN_TO_REST_PER_SECOND * seconds);
  const speedX = particle.speedX + (particle.restSpeedX - particle.speedX) * ease;
  const speedY = particle.speedY + (particle.restSpeedY - particle.speedY) * ease;
  const x = particle.x + speedX * seconds;
  const y = particle.y + speedY * seconds;
  const margin = particle.size + 2;

  const hasLeftThroughTop = y < -margin;
  const hasLeftThroughBottom = y > height + margin;
  if (hasLeftThroughTop || hasLeftThroughBottom) {
    const newX = random() * width;
    const newY = hasLeftThroughTop ? height + margin : -margin;
    return { ...particle, speedX, speedY, x: newX, y: newY, previousX: newX, previousY: newY };
  }

  const hasLeftThroughLeft = x < -margin;
  const hasLeftThroughRight = x > width + margin;
  if (hasLeftThroughLeft || hasLeftThroughRight) {
    const newX = hasLeftThroughLeft ? width + margin : -margin;
    return { ...particle, speedX, speedY, x: newX, y, previousX: newX, previousY: y };
  }

  return { ...particle, speedX, speedY, x, y, previousX: particle.x, previousY: particle.y };
}
