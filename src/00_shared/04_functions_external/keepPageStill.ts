function refuseGesture(event: Event): void {
  if (event.cancelable) event.preventDefault();
}

export function keepPageStillUnder(element: Element | null): () => void {
  element?.addEventListener('touchstart', refuseGesture, { passive: false });
  element?.addEventListener('touchmove', refuseGesture, { passive: false });
  return () => {
    element?.removeEventListener('touchstart', refuseGesture);
    element?.removeEventListener('touchmove', refuseGesture);
  };
}
