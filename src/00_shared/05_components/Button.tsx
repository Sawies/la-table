import { Icon } from '@/00_shared/05_components/Icon.tsx';
import './Button.css';

type LookOfButton = 'main' | 'quiet' | 'success' | 'danger';

interface PropertiesOfButton {
  label: string;
  onPress: () => void;
  look?: LookOfButton;
  picture?: string;
}

export function Button({ label, onPress, look = 'main', picture }: PropertiesOfButton) {
  return (
    <button type="button" className={'button button--' + look} onClick={onPress}>
      {picture === undefined ? null : <Icon picture={picture} />}
      {label}
    </button>
  );
}
