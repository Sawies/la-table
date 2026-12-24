import { Button } from '@/00_shared/05_components/Button.tsx';
import './ButtonOverPanel.css';

interface PropertiesOfButtonOverPanel {
  label: string;
  onPress: () => void;
}

export function ButtonOverPanel({ label, onPress }: PropertiesOfButtonOverPanel) {
  return (
    <div className="button-over-panel">
      <Button label={label} onPress={onPress} />
    </div>
  );
}
