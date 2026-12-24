import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { startSyncingRail, type ControllerOfRail } from '@/00_shared/04_functions_external/railOfPanels.ts';
import './RailOfPanels.css';

interface PropertiesOfRailOfPanels {
  indexOfPanel: number;
  onSettle: (indexOfPanel: number) => void;
  onMeasure: (sizeOfWindow: number) => void;
  onMount: (rail: HTMLElement | null) => void;
  children: ReactNode;
}

export function RailOfPanels({ indexOfPanel, onSettle, onMeasure, onMount, children }: PropertiesOfRailOfPanels) {
  const referenceOfRail = useRef<HTMLElement | null>(null);
  const referenceOfController = useRef<ControllerOfRail | null>(null);
  const referenceOfIndex = useRef(indexOfPanel);

  const attachRail = useCallback(
    (rail: HTMLElement | null) => {
      referenceOfRail.current = rail;
      rail?.children[referenceOfIndex.current].scrollIntoView({
        inline: 'nearest',
        block: 'nearest',
        behavior: 'instant',
      });
      onMount(rail);
    },
    [onMount]
  );

  useEffect(() => {
    referenceOfIndex.current = indexOfPanel;
    if (referenceOfController.current !== null) referenceOfController.current.moveTo(indexOfPanel);
  }, [indexOfPanel]);

  useEffect(() => {
    if (referenceOfRail.current === null) return;
    const controller = startSyncingRail(referenceOfRail.current, {
      getIndexOfPanel: () => referenceOfIndex.current,
      onChoose: onSettle,
      onMeasure,
    });
    referenceOfController.current = controller;
    return () => {
      controller.stop();
      referenceOfController.current = null;
    };
  }, [onSettle, onMeasure]);

  return (
    <nav ref={attachRail} className="rail-of-panels">
      {children}
    </nav>
  );
}
