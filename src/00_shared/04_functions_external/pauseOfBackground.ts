let isPaused = false;

export function pauseBackground(): void {
  isPaused = true;
}

export function resumeBackground(): void {
  isPaused = false;
}

export function isBackgroundPaused(): boolean {
  return isPaused;
}
