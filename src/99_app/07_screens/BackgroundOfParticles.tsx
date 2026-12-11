import { useEffect, useRef } from 'react';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { startDrawingParticles } from '@/00_shared/04_functions_external/startDrawingParticles.ts';
import './BackgroundOfParticles.css';

export function BackgroundOfParticles() {
  const referenceOfCanvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (referenceOfCanvas.current === null) return;
    return startDrawingParticles(referenceOfCanvas.current, randomNumber);
  }, []);

  return <canvas ref={referenceOfCanvas} className="background-of-particles" aria-hidden="true" />;
}
