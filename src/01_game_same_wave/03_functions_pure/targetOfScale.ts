import type { ZoneOfTarget } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import {
  HIGHEST_TARGET,
  LENGTH_OF_SCALE,
  LOWEST_TARGET,
  MAXIMUM_POINTS_PER_TURN,
  MINIMUM_POINTS_OF_ZONE,
} from '@/01_game_same_wave/02_constants/rulesOfSameWave.ts';

export function randomTarget(random: () => number): number {
  const countOfPlaces = HIGHEST_TARGET - LOWEST_TARGET + 1;
  return LOWEST_TARGET + Math.floor(random() * countOfPlaces);
}

function distanceOfEdge(points: number, widthOfZone: number): number {
  const countOfZonesInside = MAXIMUM_POINTS_PER_TURN - points;
  return widthOfZone / 2 + countOfZonesInside * widthOfZone;
}

export function pointsOfNeedle(positionOfNeedle: number, target: number, widthOfZone: number): number {
  const distance = Math.abs(positionOfNeedle - target);
  for (let points = MAXIMUM_POINTS_PER_TURN; points >= MINIMUM_POINTS_OF_ZONE; points -= 1) {
    if (distance <= distanceOfEdge(points, widthOfZone)) return points;
  }
  return 0;
}

function placeOnScale(place: number): number {
  return Math.min(LENGTH_OF_SCALE, Math.max(0, place));
}

export function zonesOfTarget(target: number, widthOfZone: number): ZoneOfTarget[] {
  const zones: ZoneOfTarget[] = [];
  for (let points = MINIMUM_POINTS_OF_ZONE; points <= MAXIMUM_POINTS_PER_TURN; points += 1) {
    const distance = distanceOfEdge(points, widthOfZone);
    zones.push({ from: placeOnScale(target - distance), to: placeOnScale(target + distance), points });
  }
  return zones;
}
