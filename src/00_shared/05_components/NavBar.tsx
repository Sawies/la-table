import type { RefObject } from 'react';
import { Icon } from '@/00_shared/05_components/Icon.tsx';
import './NavBar.css';

interface ItemOfNavBar {
  label: string;
  picture: string;
}

interface PropertiesOfNavBar {
  items: ItemOfNavBar[];
  referenceOfPill: RefObject<HTMLDivElement | null>;
  referenceOfIndicator: RefObject<HTMLDivElement | null>;
  onChoose: (indexOfItem: number) => void;
}

export function NavBar({ items, referenceOfPill, referenceOfIndicator, onChoose }: PropertiesOfNavBar) {
  return (
    <nav className="nav-bar">
      <div ref={referenceOfPill} className="nav-bar__pill">
        <div ref={referenceOfIndicator} className="nav-bar__indicator" />
        {items.map((item, index) => (
          <button key={item.label} type="button" className="nav-bar__item" onClick={() => onChoose(index)}>
            <span className="nav-bar__picture">
              <Icon picture={item.picture} />
            </span>
            <span className="nav-bar__label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
