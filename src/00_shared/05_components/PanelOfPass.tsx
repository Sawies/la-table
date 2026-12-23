import type { ReactNode } from 'react';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import './PanelOfPass.css';

interface PropertiesOfPanelOfPass {
  title: string;
  subtitle: string;
  name: string;
  hint: string;
  children?: ReactNode;
}

export function PanelOfPass({ title, subtitle, name, hint, children }: PropertiesOfPanelOfPass) {
  return (
    <Panel title={title} subtitle={subtitle} isContentCentered>
      {children}
      <p className="panel-of-pass__player">{name}</p>
      <p className="panel-of-pass__hint">{hint}</p>
    </Panel>
  );
}
