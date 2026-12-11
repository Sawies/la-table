import type { Particle } from '@/00_shared/01_types/particle.ts';
import {
  COUNT_OF_PARTICLES,
  FRAMES_PER_SECOND,
  MILLISECONDS_BETWEEN_FRAMES,
  MINIMUM_TRAVEL_FOR_STREAK,
} from '@/00_shared/02_constants/particles.ts';
import { makeParticle, moveParticle, pushParticleAway } from '@/00_shared/03_functions_pure/particles.ts';

function doNothing(): void {}

function fitCanvasToWindow(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D): void {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  context.fillStyle = 'white';
  context.strokeStyle = 'white';
}

function drawParticle(context: CanvasRenderingContext2D, particle: Particle): void {
  const travel = Math.hypot(particle.x - particle.previousX, particle.y - particle.previousY);
  context.globalAlpha = particle.opacity;
  if (travel > MINIMUM_TRAVEL_FOR_STREAK) {
    context.lineWidth = particle.size;
    context.beginPath();
    context.moveTo(particle.previousX, particle.previousY);
    context.lineTo(particle.x, particle.y);
    context.stroke();
    return;
  }
  context.fillRect(particle.x - particle.size / 2, particle.y - particle.size / 2, particle.size, particle.size);
}

function drawMovedParticles(
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
  particles: Particle[],
  random: () => number
): Particle[] {
  context.clearRect(0, 0, canvas.width, canvas.height);
  const movedParticles: Particle[] = [];
  for (const particle of particles) {
    const movedParticle = moveParticle(particle, 1 / FRAMES_PER_SECOND, canvas.width, canvas.height, random);
    drawParticle(context, movedParticle);
    movedParticles.push(movedParticle);
  }
  return movedParticles;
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

  fitCanvasToWindow(canvas, context);
  let particles: Particle[] = [];
  for (let count = 0; count < COUNT_OF_PARTICLES; count++) {
    particles.push(makeParticle(canvas.width, canvas.height, random));
  }
  particles = drawMovedParticles(canvas, context, particles, random);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return doNothing;

  const identifierOfInterval = setInterval(() => {
    particles = drawMovedParticles(canvas, context, particles, random);
  }, MILLISECONDS_BETWEEN_FRAMES);
  const onResize = () => fitCanvasToWindow(canvas, context);
  const onTap = (event: PointerEvent) => {
    particles = pushedParticles(particles, event);
  };
  window.addEventListener('resize', onResize);
  window.addEventListener('pointerdown', onTap);

  return () => {
    clearInterval(identifierOfInterval);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointerdown', onTap);
  };
}
