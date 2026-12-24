import { Button } from '@/00_shared/05_components/Button.tsx';
import './ButtonOverPanel.css';

interface PropertiesOfButtonOverPanel {
  label: string;
  isShown?: boolean;
  onPress: () => void;
}

export function ButtonOverPanel({ label, isShown = true, onPress }: PropertiesOfButtonOverPanel) {
  return (
    <div className={'button-over-panel' + (isShown ? '' : ' button-over-panel--hidden')}>
      <Button label={label} onPress={onPress} />
    </div>
  );
}
