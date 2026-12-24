import { useEffect, useState, type ReactNode } from 'react';
import { MILLISECONDS_BEFORE_ACTIONS } from '@/00_shared/02_constants/ticking.ts';
import { startWait } from '@/00_shared/04_functions_external/startWait.ts';
import { BarOfActions } from '@/00_shared/05_components/BarOfActions.tsx';

interface PropertiesOfBarAfterWait {
  isBare?: boolean;
  children: ReactNode;
}

export function BarAfterWait({ isBare, children }: PropertiesOfBarAfterWait) {
  const [isWaiting, setIsWaiting] = useState(true);

  useEffect(() => startWait(MILLISECONDS_BEFORE_ACTIONS, () => setIsWaiting(false)), []);

  return (
    <BarOfActions isAsleep={isWaiting} isBare={isBare}>
      {children}
    </BarOfActions>
  );
}
