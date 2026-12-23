import { Icon } from '@/00_shared/05_components/Icon.tsx';
import './Button.css';

type LookOfButton = 'main' | 'quiet' | 'success';

interface PropertiesOfButton {
  label: string;
  onPress: () => void;
  look?: LookOfButton;
  picture?: string;
  isDisabled?: boolean;
}

export function Button({ label, onPress, look = 'main', picture, isDisabled = false }: PropertiesOfButton) {
  return (
    <button type="button" disabled={isDisabled} className={'button button--' + look} onClick={onPress}>
      {picture === undefined ? null : <Icon picture={picture} />}
      {label}
    </button>
  );
}
