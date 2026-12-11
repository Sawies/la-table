import type { DrawingOfCanvas, MakerOfDrawing } from '@/00_shared/01_types/drawingOfCanvas.ts';
import { MAXIMUM_DENSITY_OF_CANVAS, MILLISECONDS_BETWEEN_FRAMES } from '@/00_shared/02_constants/canvas.ts';
import { prefersReducedMotion } from '@/00_shared/04_functions_external/prefersReducedMotion.ts';

function doNothing(): void {}

export function startLoopOfCanvas(
  canvas: HTMLCanvasElement,
  makeDrawing: MakerOfDrawing,
  random: () => number
): () => void {
  const context = canvas.getContext('2d');
  if (context === null) return doNothing;

  let drawing: DrawingOfCanvas | null = null;
  let identifierOfFrame = 0;
  let timeOfLastDraw = 0;

  const startDrawingAtWindowSize = (): void => {
    const density = Math.min(window.devicePixelRatio || 1, MAXIMUM_DENSITY_OF_CANVAS);
    canvas.width = window.innerWidth * density;
    canvas.height = window.innerHeight * density;
    context.setTransform(density, 0, 0, density, 0, 0);
    drawing = makeDrawing(context, window.innerWidth, window.innerHeight, random);
    drawing.drawFrame();
  };

  const onTap = (event: PointerEvent): void => {
    if (drawing !== null) drawing.tap(event.clientX, event.clientY);
  };

  const loop = (time: number): void => {
    identifierOfFrame = requestAnimationFrame(loop);
    if (document.hidden) {
      timeOfLastDraw = time;
      return;
    }
    if (time - timeOfLastDraw < MILLISECONDS_BETWEEN_FRAMES) return;
    timeOfLastDraw = time;
    if (drawing !== null) drawing.drawFrame();
  };

  startDrawingAtWindowSize();
  if (prefersReducedMotion()) return doNothing;

  identifierOfFrame = requestAnimationFrame(loop);
  window.addEventListener('resize', startDrawingAtWindowSize);
  window.addEventListener('pointerdown', onTap);

  return () => {
    cancelAnimationFrame(identifierOfFrame);
    window.removeEventListener('resize', startDrawingAtWindowSize);
    window.removeEventListener('pointerdown', onTap);
  };
}
