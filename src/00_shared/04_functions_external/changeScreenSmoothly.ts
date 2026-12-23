import type { DirectionOfTransition } from '@/00_shared/01_types/directionOfTransition.ts';
import { prefersReducedMotion } from '@/00_shared/04_functions_external/prefersReducedMotion.ts';

function waitForRender(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function canPlayTransition(): boolean {
  if (typeof document === 'undefined') return false;
  return 'startViewTransition' in document && !prefersReducedMotion();
}

function ignore(): void {}

export function changeScreenSmoothly(direction: DirectionOfTransition, changeScreen: () => void): void {
  if (!canPlayTransition()) {
    changeScreen();
    return;
  }
  document.documentElement.dataset.transition = direction;
  const transition = document.startViewTransition(async () => {
    changeScreen();
    await waitForRender();
  });
  transition.ready.catch(ignore);
}
