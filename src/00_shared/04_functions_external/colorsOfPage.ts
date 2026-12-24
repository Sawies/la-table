import type { ChannelsOfColor } from '@/00_shared/01_types/channelsOfColor.ts';

let pixelOfColors: CanvasRenderingContext2D | null = null;

function readPixelContext(): CanvasRenderingContext2D | null {
  if (pixelOfColors !== null) return pixelOfColors;
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  pixelOfColors = canvas.getContext('2d', { willReadFrequently: true });
  return pixelOfColors;
}

export function readColorOfPage(nameOfVariable: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(nameOfVariable).trim();
}

export function readChannelsOfPage(nameOfVariable: string): ChannelsOfColor {
  const context = readPixelContext();
  if (context === null) return { red: 0, green: 0, blue: 0 };
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = readColorOfPage(nameOfVariable);
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return { red: pixel[0], green: pixel[1], blue: pixel[2] };
}
