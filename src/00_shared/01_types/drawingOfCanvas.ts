export type EventOfTap = 'click' | 'pointerdown';

export interface DrawingOfCanvas {
  drawFrame: () => void;
  tap: (x: number, y: number) => void;
}

export type MakerOfDrawing = (
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  random: () => number
) => DrawingOfCanvas;
