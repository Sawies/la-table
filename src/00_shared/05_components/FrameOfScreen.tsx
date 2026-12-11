import type { ReactNode } from 'react';
import { BarOfActions } from '@/00_shared/05_components/BarOfActions.tsx';
import './FrameOfScreen.css';

interface PropertiesOfFrameOfScreen {
  title: string;
  subtitle?: string;
  aside?: ReactNode;
  actions: ReactNode;
  isContentCentered?: boolean;
  children: ReactNode;
}

export function FrameOfScreen({
  title,
  subtitle,
  aside,
  actions,
  isContentCentered = false,
  children,
}: PropertiesOfFrameOfScreen) {
  const classOfContent = 'frame-of-screen__content' + (isContentCentered ? ' frame-of-screen__content--centered' : '');

  return (
    <>
      <main className="frame-of-screen">
        <header className="frame-of-screen__header">
          <div className="frame-of-screen__headline">
            <h1 className="frame-of-screen__title">{title}</h1>
            {subtitle === undefined ? null : <p className="frame-of-screen__subtitle">{subtitle}</p>}
          </div>
          {aside}
        </header>
        <div className={classOfContent}>{children}</div>
      </main>
      <BarOfActions>{actions}</BarOfActions>
    </>
  );
}
