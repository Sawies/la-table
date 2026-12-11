import type { Crumb, Fish } from '@/00_shared/01_types/fieldOfWater.ts';
import {
  DISTANCE_OF_FISH_EATING,
  DISTANCE_OF_FISH_SCARE,
  FORCE_OF_FISH_SCARE,
  GROWTH_OF_FISH_PER_CRUMB,
  SLOWDOWN_OF_FISH_PER_SIZE,
  SPEED_FACTOR_OF_FISH,
} from '@/00_shared/02_constants/water.ts';

interface FishAfterStep {
  fish: Fish;
  crumbs: Crumb[];
}

export function makeFish(width: number, height: number, random: () => number): Fish {
  return {
    x: random() * width,
    y: random() * height,
    speedX: (random() - 0.5) * 4,
    speedY: (random() - 0.5) * 2,
    angle: random() * Math.PI * 2,
    seconds: random() * 10,
    cruiseSpeedX: (random() - 0.5) * 4,
    scale: 1,
    secondsSinceBounce: Infinity,
  };
}

export function scareFish(fish: Fish, fromX: number, fromY: number): Fish {
  const distanceX = fish.x - fromX;
  const distanceY = fish.y - fromY;
  const distance = Math.hypot(distanceX, distanceY);
  if (distance >= DISTANCE_OF_FISH_SCARE) return fish;
  const force = (1 - distance / DISTANCE_OF_FISH_SCARE) * FORCE_OF_FISH_SCARE;
  const angle = Math.atan2(distanceY, distanceX);
  return { ...fish, speedX: Math.cos(angle) * force, speedY: Math.sin(angle) * force };
}

function wrapped(value: number, size: number): number {
  if (value < 0) return size;
  if (value > size) return 0;
  return value;
}

export function swimFish(fish: Fish, crumbs: Crumb[], seconds: number, width: number, height: number): FishAfterStep {
  const time = fish.seconds + seconds;
  const speedY = Math.sin(time * 0.8) * 2 + Math.sin(time * 2.3) * 1.2 + Math.sin(time * 0.4) * 0.8;
  const speedX = fish.cruiseSpeedX + Math.sin(time * 0.6 + fish.cruiseSpeedX) * 0.5 + Math.sin(time * 1.5) * 0.3;
  const slowdown = 1 / (1 + (fish.scale - 1) * SLOWDOWN_OF_FISH_PER_SIZE);
  const distanceFactor = slowdown * seconds * SPEED_FACTOR_OF_FISH;
  const x = wrapped(fish.x + speedX * distanceFactor, width);
  const y = wrapped(fish.y + speedY * distanceFactor, height);

  let scale = fish.scale;
  let secondsSinceBounce = fish.secondsSinceBounce + seconds;
  const remainingCrumbs: Crumb[] = [];
  for (const crumb of crumbs) {
    const isEaten = Math.hypot(x - crumb.x, y - crumb.y) < DISTANCE_OF_FISH_EATING * scale;
    if (isEaten) {
      scale += GROWTH_OF_FISH_PER_CRUMB;
      secondsSinceBounce = 0;
    } else {
      remainingCrumbs.push(crumb);
    }
  }
  const movedFish: Fish = {
    ...fish,
    x,
    y,
    speedX,
    speedY,
    angle: Math.atan2(speedY, speedX),
    seconds: time,
    scale,
    secondsSinceBounce,
  };
  return { fish: movedFish, crumbs: remainingCrumbs };
}
