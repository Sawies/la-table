import type { DrawingOfCanvas, EventOfTap, MakerOfDrawing } from '@/00_shared/01_types/drawingOfCanvas.ts';
import {
  HEIGHT_CHANGE_TO_RESTART,
  MAXIMUM_DENSITY_OF_CANVAS,
  MILLISECONDS_BETWEEN_FRAMES,
  MILLISECONDS_OF_FRAME_TOLERANCE,
} from '@/00_shared/02_constants/canvas.ts';
import { prefersReducedMotion } from '@/00_shared/04_functions_external/prefersReducedMotion.ts';

function doNothing(): void {}

export function startLoopOfCanvas(
  canvas: HTMLCanvasElement,
  makeDrawing: MakerOfDrawing,
  eventOfTap: EventOfTap,
  random: () => number
): () => void {
  const context = canvas.getContext('2d');
  if (context === null) return doNothing;

  let drawing: DrawingOfCanvas | null = null;
  let identifierOfFrame = 0;
  let timeOfLastDraw = 0;
  let widthOfDrawing = 0;
  let heightOfDrawing = 0;

  const startDrawingAtWindowSize = (): void => {
    widthOfDrawing = window.innerWidth;
    heightOfDrawing = window.innerHeight;
    const density = Math.min(window.devicePixelRatio || 1, MAXIMUM_DENSITY_OF_CANVAS);
    canvas.width = window.innerWidth * density;
    canvas.height = window.innerHeight * density;
    context.setTransform(density, 0, 0, density, 0, 0);
    drawing = makeDrawing(context, window.innerWidth, window.innerHeight, random);
    drawing.drawFrame();
  };

  const restartIfSizeChanged = (): void => {
    const hasNewWidth = window.innerWidth !== widthOfDrawing;
    const hasNewHeight = Math.abs(window.innerHeight - heightOfDrawing) > HEIGHT_CHANGE_TO_RESTART;
    if (hasNewWidth || hasNewHeight) startDrawingAtWindowSize();
  };

  const onTap = (event: MouseEvent): void => {
    if (drawing !== null) drawing.tap(event.clientX, event.clientY);
  };

  const loop = (time: number): void => {
    identifierOfFrame = requestAnimationFrame(loop);
    if (document.hidden) {
      timeOfLastDraw = time;
      return;
    }
    const milliseconds = time - timeOfLastDraw;
    if (milliseconds < MILLISECONDS_BETWEEN_FRAMES - MILLISECONDS_OF_FRAME_TOLERANCE) return;
    timeOfLastDraw =
      milliseconds > 2 * MILLISECONDS_BETWEEN_FRAMES ? time : timeOfLastDraw + MILLISECONDS_BETWEEN_FRAMES;
    if (drawing !== null) drawing.drawFrame();
  };

  startDrawingAtWindowSize();
  window.addEventListener('resize', restartIfSizeChanged);
  if (prefersReducedMotion()) return () => window.removeEventListener('resize', restartIfSizeChanged);

  identifierOfFrame = requestAnimationFrame(loop);
  window.addEventListener(eventOfTap, onTap);

  return () => {
    cancelAnimationFrame(identifierOfFrame);
    window.removeEventListener('resize', restartIfSizeChanged);
    window.removeEventListener(eventOfTap, onTap);
  };
}
