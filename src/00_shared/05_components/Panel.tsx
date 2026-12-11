import type { ReactNode } from 'react';
import { Icon } from '@/00_shared/05_components/Icon.tsx';
import './Panel.css';

interface PropertiesOfPanel {
  title: string;
  subtitle?: string;
  picture?: string;
  isContentCentered?: boolean;
  actionOfHeader?: ReactNode;
  children: ReactNode;
}

export function Panel({
  title,
  subtitle,
  picture,
  isContentCentered = false,
  actionOfHeader,
  children,
}: PropertiesOfPanel) {
  const classOfBody = 'panel__body' + (isContentCentered ? ' panel__body--centered' : '');

  return (
    <section className="panel">
      <header className="panel__header">
        {picture === undefined ? null : (
          <span className="panel__picture">
            <Icon picture={picture} />
          </span>
        )}
        <div className="panel__headline">
          <h1 className="panel__title">{title}</h1>
          {subtitle === undefined ? null : <p className="panel__subtitle">{subtitle}</p>}
        </div>
        {actionOfHeader === undefined ? null : <div className="panel__action">{actionOfHeader}</div>}
      </header>
      <div className={classOfBody}>{children}</div>
    </section>
  );
}
