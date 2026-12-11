import { FRAMES_PER_SECOND } from '@/00_shared/02_constants/canvas.ts';

export function makeReaderOfColorEverySecond<Color>(readColor: () => Color): () => Color {
  let color = readColor();
  let framesBeforeReading = FRAMES_PER_SECOND;
  return () => {
    framesBeforeReading -= 1;
    if (framesBeforeReading <= 0) {
      color = readColor();
      framesBeforeReading = FRAMES_PER_SECOND;
    }
    return color;
  };
}
