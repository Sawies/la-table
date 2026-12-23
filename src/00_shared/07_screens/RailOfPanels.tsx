import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { startSyncingRail, type ControllerOfRail } from '@/00_shared/04_functions_external/railOfPanels.ts';
import './RailOfPanels.css';

interface PropertiesOfRailOfPanels {
  countOfPanels: number;
  indexOfPanel: number;
  onSettle: (indexOfPanel: number) => void;
  onMount: (rail: HTMLElement | null) => void;
  children: ReactNode;
}

export function RailOfPanels({ countOfPanels, indexOfPanel, onSettle, onMount, children }: PropertiesOfRailOfPanels) {
  const referenceOfRail = useRef<HTMLElement | null>(null);
  const referenceOfController = useRef<ControllerOfRail | null>(null);
  const referenceOfIndex = useRef(indexOfPanel);

  const attachRail = useCallback(
    (rail: HTMLElement | null) => {
      referenceOfRail.current = rail;
      onMount(rail);
    },
    [onMount]
  );

  useEffect(() => {
    referenceOfIndex.current = indexOfPanel;
    if (referenceOfController.current !== null) referenceOfController.current.moveTo(indexOfPanel);
  }, [indexOfPanel]);

  useEffect(() => {
    if (referenceOfController.current !== null) referenceOfController.current.measureAgain();
  }, [countOfPanels]);

  useEffect(() => {
    if (referenceOfRail.current === null) return;
    const controller = startSyncingRail(referenceOfRail.current, {
      getIndexOfPanel: () => referenceOfIndex.current,
      onChoose: onSettle,
    });
    referenceOfController.current = controller;
    return () => {
      controller.stop();
      referenceOfController.current = null;
    };
  }, [onSettle]);

  return (
    <nav ref={attachRail} className="rail-of-panels">
      {children}
    </nav>
  );
}
