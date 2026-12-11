import type { ReactNode } from 'react';
import './BarOfActions.css';

interface PropertiesOfBarOfActions {
  children: ReactNode;
}

export function BarOfActions({ children }: PropertiesOfBarOfActions) {
  return (
    <nav className="bar-of-actions">
      <div className="bar-of-actions__pill">{children}</div>
    </nav>
  );
}
