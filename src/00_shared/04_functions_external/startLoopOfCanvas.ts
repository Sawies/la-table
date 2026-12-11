import type { DrawingOfCanvas, MakerOfDrawing } from '@/00_shared/01_types/drawingOfCanvas.ts';
import { MILLISECONDS_BETWEEN_FRAMES } from '@/00_shared/02_constants/canvas.ts';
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

  const startDrawingAtWindowSize = (): void => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawing = makeDrawing(context, canvas.width, canvas.height, random);
    drawing.drawFrame();
  };

  const drawNextFrame = (): void => {
    if (drawing !== null) drawing.drawFrame();
  };

  const onTap = (event: PointerEvent): void => {
    if (drawing !== null) drawing.tap(event.clientX, event.clientY);
  };

  startDrawingAtWindowSize();
  if (prefersReducedMotion()) return doNothing;

  const identifierOfInterval = setInterval(drawNextFrame, MILLISECONDS_BETWEEN_FRAMES);
  window.addEventListener('resize', startDrawingAtWindowSize);
  window.addEventListener('pointerdown', onTap);

  return () => {
    clearInterval(identifierOfInterval);
    window.removeEventListener('resize', startDrawingAtWindowSize);
    window.removeEventListener('pointerdown', onTap);
  };
}
