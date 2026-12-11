import type { DrawingOfCanvas } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { Particle } from '@/00_shared/01_types/particle.ts';
import { FRAMES_PER_SECOND, SECONDS_PER_FRAME } from '@/00_shared/02_constants/canvas.ts';
import {
  COLOR_OF_BACKDROP_BOTTOM,
  COLOR_OF_BACKDROP_TOP,
  COUNT_OF_PARTICLES,
  MAXIMUM_OPACITY_OF_GRAIN,
  MINIMUM_TRAVEL_FOR_STREAK,
  RATIO_OF_GRAIN_PIXELS,
  SIZE_OF_GRAIN_TILE,
} from '@/00_shared/02_constants/particles.ts';
import { makeParticle, moveParticle, pushParticleAway } from '@/00_shared/03_functions_pure/particles.ts';
import { readColorOfPage } from '@/00_shared/04_functions_external/colorsOfPage.ts';

function makeGrainPattern(context: CanvasRenderingContext2D, random: () => number): CanvasPattern | null {
  const tile = document.createElement('canvas');
  tile.width = SIZE_OF_GRAIN_TILE;
  tile.height = SIZE_OF_GRAIN_TILE;
  const contextOfTile = tile.getContext('2d');
  if (contextOfTile === null) return null;

  const image = contextOfTile.createImageData(SIZE_OF_GRAIN_TILE, SIZE_OF_GRAIN_TILE);
  for (let start = 0; start < image.data.length; start += 4) {
    const hasGrain = random() < RATIO_OF_GRAIN_PIXELS;
    image.data[start] = 255;
    image.data[start + 1] = 255;
    image.data[start + 2] = 255;
    image.data[start + 3] = hasGrain ? random() * MAXIMUM_OPACITY_OF_GRAIN : 0;
  }
  contextOfTile.putImageData(image, 0, 0);
  return context.createPattern(tile, 'repeat');
}

function makeBackdropGradient(context: CanvasRenderingContext2D, height: number): CanvasGradient {
  const gradient = context.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, COLOR_OF_BACKDROP_TOP);
  gradient.addColorStop(1, COLOR_OF_BACKDROP_BOTTOM);
  return gradient;
}

function drawParticle(context: CanvasRenderingContext2D, particle: Particle, color: string): void {
  const size = particle.size + particle.sizeBoost;
  const travel = Math.hypot(particle.x - particle.previousX, particle.y - particle.previousY);
  context.globalAlpha = particle.opacity;
  context.fillStyle = color;
  context.strokeStyle = color;
  if (travel > MINIMUM_TRAVEL_FOR_STREAK) {
    context.lineWidth = size;
    context.beginPath();
    context.moveTo(particle.previousX, particle.previousY);
    context.lineTo(particle.x, particle.y);
    context.stroke();
    return;
  }
  context.fillRect(particle.x - size / 2, particle.y - size / 2, size, size);
}

export function makeDrawingOfParticles(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  random: () => number
): DrawingOfCanvas {
  const grain = makeGrainPattern(context, random);
  const backdrop = makeBackdropGradient(context, height);
  let colorOfAccent = readColorOfPage('--accent-color');
  let framesBeforeReadingColor = FRAMES_PER_SECOND;
  let particles: Particle[] = [];
  for (let count = 0; count < COUNT_OF_PARTICLES; count++) {
    particles.push(makeParticle(width, height, random));
  }

  const drawBackdrop = (): void => {
    context.globalAlpha = 1;
    context.fillStyle = backdrop;
    context.fillRect(0, 0, width, height);
    if (grain === null) return;
    context.fillStyle = grain;
    context.fillRect(0, 0, width, height);
  };

  return {
    drawFrame: () => {
      framesBeforeReadingColor -= 1;
      if (framesBeforeReadingColor <= 0) {
        colorOfAccent = readColorOfPage('--accent-color');
        framesBeforeReadingColor = FRAMES_PER_SECOND;
      }
      drawBackdrop();
      const movedParticles: Particle[] = [];
      for (const particle of particles) {
        const movedParticle = moveParticle(particle, SECONDS_PER_FRAME, width, height, random);
        drawParticle(context, movedParticle, colorOfAccent);
        movedParticles.push(movedParticle);
      }
      particles = movedParticles;
    },
    tap: (x, y) => {
      const pushedParticles: Particle[] = [];
      for (const particle of particles) {
        pushedParticles.push(pushParticleAway(particle, x, y));
      }
      particles = pushedParticles;
    },
  };
}
