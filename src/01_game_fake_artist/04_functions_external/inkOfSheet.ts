import type { Point } from '@/00_shared/01_types/point.ts';
import type { FrameOfDrawing, SizeOfSheet } from '@/01_game_fake_artist/01_types/frameOfDrawing.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { MAXIMUM_PIXELS_PER_POINT, THICKNESS_OF_STROKE } from '@/01_game_fake_artist/02_constants/sheetOfDrawing.ts';
import { frameOfFullSheet, middleOfPoints } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';

type FrameOfSheet = (size: SizeOfSheet, strokes: StrokeOfDrawing[]) => FrameOfDrawing;

function pixelsPerPoint(): number {
  return Math.min(window.devicePixelRatio, MAXIMUM_PIXELS_PER_POINT);
}

function prepareInk(canvas: HTMLCanvasElement, color: string, frame: FrameOfDrawing): CanvasRenderingContext2D | null {
  const context = canvas.getContext('2d');
  if (context === null) return null;
  const pixels = pixelsPerPoint();
  const scale = pixels * frame.scale;
  context.setTransform(scale, 0, 0, scale, pixels * frame.left, pixels * frame.top);
  context.lineWidth = THICKNESS_OF_STROKE;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.strokeStyle = color;
  context.fillStyle = color;
  return context;
}

function drawDot(context: CanvasRenderingContext2D, point: Point): void {
  context.beginPath();
  context.arc(point.x, point.y, THICKNESS_OF_STROKE / 2, 0, Math.PI * 2);
  context.fill();
}

function drawCurveTo(context: CanvasRenderingContext2D, points: Point[], index: number): void {
  const corner = points[index - 1];
  const start = index === 1 ? corner : middleOfPoints(points[index - 2], corner);
  const end = middleOfPoints(corner, points[index]);
  context.beginPath();
  context.moveTo(start.x, start.y);
  context.quadraticCurveTo(corner.x, corner.y, end.x, end.y);
  context.stroke();
}

function drawEnd(context: CanvasRenderingContext2D, points: Point[]): void {
  if (points.length < 2) return;
  const last = points[points.length - 1];
  const start = middleOfPoints(points[points.length - 2], last);
  context.beginPath();
  context.moveTo(start.x, start.y);
  context.lineTo(last.x, last.y);
  context.stroke();
}

export function drawNewestPoint(canvas: HTMLCanvasElement, points: Point[], color: string): void {
  const context = prepareInk(canvas, color, frameOfFullSheet());
  if (context === null) return;
  if (points.length === 1) drawDot(context, points[0]);
  else drawCurveTo(context, points, points.length - 1);
}

function drawStroke(canvas: HTMLCanvasElement, stroke: StrokeOfDrawing, frame: FrameOfDrawing): void {
  const context = prepareInk(canvas, stroke.color, frame);
  if (context === null) return;
  drawDot(context, stroke.points[0]);
  for (let index = 1; index < stroke.points.length; index += 1) {
    drawCurveTo(context, stroke.points, index);
  }
  drawEnd(context, stroke.points);
}

function sizeOfCanvas(canvas: HTMLCanvasElement): SizeOfSheet {
  return { width: canvas.clientWidth, height: canvas.clientHeight };
}

function fitPixels(canvas: HTMLCanvasElement, { width, height }: SizeOfSheet): void {
  canvas.width = Math.round(width * pixelsPerPoint());
  canvas.height = Math.round(height * pixelsPerPoint());
}

export function startShowingStrokes(
  canvas: HTMLCanvasElement,
  strokes: StrokeOfDrawing[],
  frameOfSheet: FrameOfSheet
): () => void {
  let size = sizeOfCanvas(canvas);

  function redraw(): void {
    fitPixels(canvas, size);
    const frame = frameOfSheet(size, strokes);
    for (const stroke of strokes) {
      drawStroke(canvas, stroke, frame);
    }
  }

  const observer = new ResizeObserver(() => {
    const newSize = sizeOfCanvas(canvas);
    if (newSize.width === size.width && newSize.height === size.height) return;
    size = newSize;
    redraw();
  });
  redraw();
  observer.observe(canvas);
  return () => observer.disconnect();
}
