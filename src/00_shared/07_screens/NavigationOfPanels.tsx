import { useEffect, useRef } from 'react';
import { MILLISECONDS_OF_SCROLL_FROM_NAVIGATION } from '@/00_shared/02_constants/rail.ts';
import {
  startIndicatorOfNavigation,
  type IndicatorOfNavigation,
} from '@/00_shared/04_functions_external/indicatorOfNavigation.ts';
import { NavBar } from '@/00_shared/05_components/NavBar.tsx';

interface ItemOfNavigation {
  label: string;
  picture: string;
}

interface PropertiesOfNavigationOfPanels {
  rail: HTMLElement | null;
  items: ItemOfNavigation[];
  indexOfPanel: number;
  onChoose: (indexOfPanel: number) => void;
}

export function NavigationOfPanels({ rail, items, indexOfPanel, onChoose }: PropertiesOfNavigationOfPanels) {
  const referenceOfPill = useRef<HTMLDivElement>(null);
  const referenceOfIndicator = useRef<HTMLDivElement>(null);
  const referenceOfIndex = useRef(indexOfPanel);
  const referenceOfIndicatorEngine = useRef<IndicatorOfNavigation | null>(null);
  const referenceOfHandledIndex = useRef<number | null>(null);

  useEffect(() => {
    referenceOfIndex.current = indexOfPanel;
  }, [indexOfPanel]);

  useEffect(() => {
    const pill = referenceOfPill.current;
    const indicator = referenceOfIndicator.current;
    if (pill === null || indicator === null || rail === null) return;
    const indicatorOfNavigation = startIndicatorOfNavigation({
      pill,
      indicator,
      rail,
      getIndexOfPanel: () => referenceOfIndex.current,
    });
    referenceOfIndicatorEngine.current = indicatorOfNavigation;
    return () => {
      indicatorOfNavigation.stop();
      referenceOfIndicatorEngine.current = null;
    };
  }, [rail]);

  useEffect(() => {
    if (referenceOfHandledIndex.current === null) {
      referenceOfHandledIndex.current = indexOfPanel;
      return;
    }
    if (referenceOfHandledIndex.current === indexOfPanel) return;
    referenceOfHandledIndex.current = indexOfPanel;
    const indicatorOfNavigation = referenceOfIndicatorEngine.current;
    if (indicatorOfNavigation === null) return;
    const isFromScroll = Date.now() - indicatorOfNavigation.timeOfLastScroll() < MILLISECONDS_OF_SCROLL_FROM_NAVIGATION;
    if (isFromScroll) return;
    const identifierOfFrame = requestAnimationFrame(() => indicatorOfNavigation.landOn(indexOfPanel));
    return () => cancelAnimationFrame(identifierOfFrame);
  }, [indexOfPanel]);

  return (
    <NavBar
      items={items}
      referenceOfPill={referenceOfPill}
      referenceOfIndicator={referenceOfIndicator}
      onChoose={onChoose}
    />
  );
}
