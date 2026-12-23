import type { Point } from '@/00_shared/01_types/point.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import {
  MAXIMUM_PIXELS_PER_POINT,
  THICKNESS_OF_STROKE,
  WIDTH_OF_SHEET,
} from '@/01_game_fake_artist/02_constants/sheetOfDrawing.ts';
import { colorOfArtist, middleOfPoints } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';

function prepareInk(canvas: HTMLCanvasElement, color: string): CanvasRenderingContext2D | null {
  const context = canvas.getContext('2d');
  if (context === null) return null;
  const scale = canvas.width / WIDTH_OF_SHEET;
  context.setTransform(scale, 0, 0, scale, 0, 0);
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
  const context = prepareInk(canvas, color);
  if (context === null) return;
  if (points.length === 1) drawDot(context, points[0]);
  else drawCurveTo(context, points, points.length - 1);
}

function drawStroke(canvas: HTMLCanvasElement, stroke: StrokeOfDrawing): void {
  const context = prepareInk(canvas, colorOfArtist(stroke.indexOfPlayer));
  if (context === null) return;
  drawDot(context, stroke.points[0]);
  for (let index = 1; index < stroke.points.length; index += 1) {
    drawCurveTo(context, stroke.points, index);
  }
  drawEnd(context, stroke.points);
}

function redrawSheet(canvas: HTMLCanvasElement, strokes: StrokeOfDrawing[]): void {
  const pixelsPerPoint = Math.min(window.devicePixelRatio, MAXIMUM_PIXELS_PER_POINT);
  canvas.width = Math.round(canvas.clientWidth * pixelsPerPoint);
  canvas.height = Math.round(canvas.clientHeight * pixelsPerPoint);
  for (const stroke of strokes) {
    drawStroke(canvas, stroke);
  }
}

export function startShowingStrokes(canvas: HTMLCanvasElement, strokes: StrokeOfDrawing[]): () => void {
  redrawSheet(canvas, strokes);
  let width = canvas.clientWidth;
  const observer = new ResizeObserver(() => {
    if (canvas.clientWidth === width) return;
    width = canvas.clientWidth;
    redrawSheet(canvas, strokes);
  });
  observer.observe(canvas);
  return () => observer.disconnect();
}
