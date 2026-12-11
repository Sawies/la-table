import { BarOfActions } from '@/00_shared/05_components/BarOfActions.tsx';
import { Icon } from '@/00_shared/05_components/Icon.tsx';
import './NavBar.css';

interface ItemOfNavBar {
  label: string;
  picture: string;
}

interface PropertiesOfNavBar {
  items: ItemOfNavBar[];
  indexOfItem: number;
  onChoose: (indexOfItem: number) => void;
}

export function NavBar({ items, indexOfItem, onChoose }: PropertiesOfNavBar) {
  const widthOfIndicator = 100 / items.length + '%';
  const shiftOfIndicator = 'translateX(' + indexOfItem * 100 + '%)';

  return (
    <BarOfActions>
      <div className="nav-bar">
        <div className="nav-bar__indicator" style={{ width: widthOfIndicator, transform: shiftOfIndicator }} />
        {items.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-current={index === indexOfItem ? 'page' : undefined}
            className={'nav-bar__item' + (index === indexOfItem ? ' is-active' : '')}
            onClick={() => onChoose(index)}>
            <span className="nav-bar__picture">
              <Icon picture={item.picture} />
            </span>
            <span className="nav-bar__label">{item.label}</span>
          </button>
        ))}
      </div>
    </BarOfActions>
  );
}
