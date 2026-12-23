import type { ReactNode } from 'react';
import './BarOfActions.css';

interface PropertiesOfBarOfActions {
  isAsleep?: boolean;
  children: ReactNode;
}

export function BarOfActions({ isAsleep = false, children }: PropertiesOfBarOfActions) {
  return (
    <nav className={isAsleep ? 'bar-of-actions bar-of-actions--asleep' : 'bar-of-actions'}>
      <div className="bar-of-actions__pill">{children}</div>
    </nav>
  );
}
