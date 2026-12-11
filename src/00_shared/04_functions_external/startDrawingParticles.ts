import type { Particle } from '@/00_shared/01_types/particle.ts';
import {
  COLOR_OF_BACKDROP_BOTTOM,
  COLOR_OF_BACKDROP_TOP,
  COUNT_OF_PARTICLES,
  FRAMES_PER_SECOND,
  MAXIMUM_OPACITY_OF_GRAIN,
  MILLISECONDS_BETWEEN_FRAMES,
  MINIMUM_TRAVEL_FOR_STREAK,
  RATIO_OF_GRAIN_PIXELS,
  SIZE_OF_GRAIN_TILE,
} from '@/00_shared/02_constants/particles.ts';
import { makeParticle, moveParticle, pushParticleAway } from '@/00_shared/03_functions_pure/particles.ts';
import { readAccentColorOfPage } from '@/00_shared/04_functions_external/accentOfPage.ts';
import { prefersReducedMotion } from '@/00_shared/04_functions_external/prefersReducedMotion.ts';

function doNothing(): void {}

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

function drawBackdrop(
  context: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  backdrop: CanvasGradient,
  grain: CanvasPattern | null
): void {
  context.globalAlpha = 1;
  context.fillStyle = backdrop;
  context.fillRect(0, 0, canvas.width, canvas.height);
  if (grain === null) return;
  context.fillStyle = grain;
  context.fillRect(0, 0, canvas.width, canvas.height);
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

function pushedParticles(particles: Particle[], event: PointerEvent): Particle[] {
  const result: Particle[] = [];
  for (const particle of particles) {
    result.push(pushParticleAway(particle, event.clientX, event.clientY));
  }
  return result;
}

export function startDrawingParticles(canvas: HTMLCanvasElement, random: () => number): () => void {
  const context = canvas.getContext('2d');
  if (context === null) return doNothing;

  const grain = makeGrainPattern(context, random);
  let backdrop = makeBackdropGradient(context, 0);
  let colorOfAccent = readAccentColorOfPage();
  let framesBeforeReadingColor = FRAMES_PER_SECOND;
  let particles: Particle[] = [];

  const fitCanvasToWindow = (): void => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    backdrop = makeBackdropGradient(context, canvas.height);
  };

  const drawFrame = (): void => {
    framesBeforeReadingColor -= 1;
    if (framesBeforeReadingColor <= 0) {
      colorOfAccent = readAccentColorOfPage();
      framesBeforeReadingColor = FRAMES_PER_SECOND;
    }
    drawBackdrop(context, canvas, backdrop, grain);
    const movedParticles: Particle[] = [];
    for (const particle of particles) {
      const movedParticle = moveParticle(particle, 1 / FRAMES_PER_SECOND, canvas.width, canvas.height, random);
      drawParticle(context, movedParticle, colorOfAccent);
      movedParticles.push(movedParticle);
    }
    particles = movedParticles;
  };

  fitCanvasToWindow();
  for (let count = 0; count < COUNT_OF_PARTICLES; count++) {
    particles.push(makeParticle(canvas.width, canvas.height, random));
  }
  drawFrame();

  if (prefersReducedMotion()) return doNothing;

  const identifierOfInterval = setInterval(drawFrame, MILLISECONDS_BETWEEN_FRAMES);
  const onTap = (event: PointerEvent) => {
    particles = pushedParticles(particles, event);
  };
  window.addEventListener('resize', fitCanvasToWindow);
  window.addEventListener('pointerdown', onTap);

  return () => {
    clearInterval(identifierOfInterval);
    window.removeEventListener('resize', fitCanvasToWindow);
    window.removeEventListener('pointerdown', onTap);
  };
}
