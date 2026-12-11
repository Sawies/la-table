import { useEffect, useRef, type ReactNode } from 'react';
import { scrollRailToPanel, startWatchingPanelsOfRail } from '@/00_shared/04_functions_external/railOfPanels.ts';
import './RailOfPanels.css';

interface PropertiesOfRailOfPanels {
  indexOfPanel: number;
  onSettle: (indexOfPanel: number) => void;
  children: ReactNode;
}

export function RailOfPanels({ indexOfPanel, onSettle, children }: PropertiesOfRailOfPanels) {
  const referenceOfRail = useRef<HTMLDivElement>(null);
  const isFirstScroll = useRef(true);

  useEffect(() => {
    if (referenceOfRail.current === null) return;
    return startWatchingPanelsOfRail(referenceOfRail.current, onSettle);
  }, [onSettle]);

  useEffect(() => {
    if (referenceOfRail.current === null) return;
    scrollRailToPanel(referenceOfRail.current, indexOfPanel, !isFirstScroll.current);
    isFirstScroll.current = false;
  }, [indexOfPanel]);

  return (
    <div ref={referenceOfRail} className="rail-of-panels">
      {children}
    </div>
  );
}
