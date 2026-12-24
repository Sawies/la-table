import type { ReactNode } from 'react';
import './BarOfActions.css';

interface PropertiesOfBarOfActions {
  isAsleep?: boolean;
  isBare?: boolean;
  children: ReactNode;
}

export function BarOfActions({ isAsleep = false, isBare = false, children }: PropertiesOfBarOfActions) {
  const classOfSleep = isAsleep ? ' bar-of-actions--asleep' : '';
  const classOfLook = isBare ? ' bar-of-actions--bare' : '';

  return (
    <nav className={'bar-of-actions' + classOfSleep + classOfLook}>
      <div className="bar-of-actions__pill">{children}</div>
    </nav>
  );
}
