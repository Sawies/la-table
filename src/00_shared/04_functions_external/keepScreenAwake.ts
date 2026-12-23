export function keepScreenAwake(): () => void {
  let lock: WakeLockSentinel | null = null;
  let isStopped = false;

  async function askForLock(): Promise<void> {
    if (document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return;
    try {
      const newLock = await navigator.wakeLock.request('screen');
      if (isStopped) await newLock.release();
      else lock = newLock;
    } catch {
      lock = null;
    }
  }

  void askForLock();
  document.addEventListener('visibilitychange', askForLock);
  return () => {
    isStopped = true;
    document.removeEventListener('visibilitychange', askForLock);
    void lock?.release();
  };
}
