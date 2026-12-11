import { Icon } from '@/00_shared/05_components/Icon.tsx';
import './ButtonOfIcon.css';

type LookOfButtonOfIcon = 'quiet' | 'danger' | 'glass';

interface PropertiesOfButtonOfIcon {
  picture: string;
  label: string;
  onPress: () => void;
  look?: LookOfButtonOfIcon;
}

export function ButtonOfIcon({ picture, label, onPress, look = 'quiet' }: PropertiesOfButtonOfIcon) {
  return (
    <button type="button" className={'button-of-icon button-of-icon--' + look} aria-label={label} onClick={onPress}>
      <Icon picture={picture} />
    </button>
  );
}
