import type { Rgb } from '@/00_shared/01_types/rgb.ts';

export function readColorOfPage(nameOfVariable: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(nameOfVariable).trim();
}

export function readRgbOfPage(nameOfVariable: string): Rgb {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (context === null) return { red: 0, green: 0, blue: 0 };
  context.fillStyle = readColorOfPage(nameOfVariable);
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return { red: pixel[0], green: pixel[1], blue: pixel[2] };
}
