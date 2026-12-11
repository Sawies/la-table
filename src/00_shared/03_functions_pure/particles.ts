import type { Particle } from '@/00_shared/01_types/particle.ts';
import {
  FORCE_OF_PUSH,
  RADIUS_OF_PUSH,
  RETURN_OF_OPACITY_PER_SECOND,
  RETURN_OF_SIZE_PER_SECOND,
  RETURN_TO_REST_PER_SECOND,
  SIZE_BOOST_OF_PUSH,
} from '@/00_shared/02_constants/particles.ts';

function easedToward(value: number, target: number, ratePerSecond: number, seconds: number): number {
  return value + (target - value) * Math.min(1, ratePerSecond * seconds);
}

export function makeParticle(width: number, height: number, random: () => number): Particle {
  const x = random() * width;
  const y = random() * height;
  const restSpeedX = (random() - 0.5) * 6;
  const restSpeedY = -4 - random() * 10;
  const restOpacity = 0.25 + random() * 0.55;
  return {
    x,
    y,
    previousX: x,
    previousY: y,
    size: 1 + random() * 2.2,
    sizeBoost: 0,
    opacity: restOpacity,
    restOpacity,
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

  const closeness = 1 - distance / RADIUS_OF_PUSH;
  const force = closeness * FORCE_OF_PUSH;
  return {
    ...particle,
    speedX: particle.speedX + (distanceX / (distance + 1)) * force,
    speedY: particle.speedY + (distanceY / (distance + 1)) * force,
    opacity: 1,
    sizeBoost: Math.max(particle.sizeBoost, closeness * SIZE_BOOST_OF_PUSH),
  };
}

export function moveParticle(
  particle: Particle,
  seconds: number,
  width: number,
  height: number,
  random: () => number
): Particle {
  const speedX = easedToward(particle.speedX, particle.restSpeedX, RETURN_TO_REST_PER_SECOND, seconds);
  const speedY = easedToward(particle.speedY, particle.restSpeedY, RETURN_TO_REST_PER_SECOND, seconds);
  const sizeBoost = easedToward(particle.sizeBoost, 0, RETURN_OF_SIZE_PER_SECOND, seconds);
  const opacity = easedToward(particle.opacity, particle.restOpacity, RETURN_OF_OPACITY_PER_SECOND, seconds);
  const x = particle.x + speedX * seconds;
  const y = particle.y + speedY * seconds;
  const margin = particle.size + 2;
  const eased = { ...particle, speedX, speedY, sizeBoost, opacity };

  const hasLeftThroughTop = y < -margin;
  const hasLeftThroughBottom = y > height + margin;
  if (hasLeftThroughTop || hasLeftThroughBottom) {
    const newX = random() * width;
    const newY = hasLeftThroughTop ? height + margin : -margin;
    return { ...eased, x: newX, y: newY, previousX: newX, previousY: newY };
  }

  const hasLeftThroughLeft = x < -margin;
  const hasLeftThroughRight = x > width + margin;
  if (hasLeftThroughLeft || hasLeftThroughRight) {
    const newX = hasLeftThroughLeft ? width + margin : -margin;
    return { ...eased, x: newX, y, previousX: newX, previousY: y };
  }

  return { ...eased, x, y, previousX: particle.x, previousY: particle.y };
}
