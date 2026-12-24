import { ButtonOverPanel } from '@/00_shared/05_components/ButtonOverPanel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfButtonOfPanel {
  indexOfPanel: number;
  label: string;
  onPress: () => void;
}

export function ButtonOfPanel({ indexOfPanel, label, onPress }: PropertiesOfButtonOfPanel) {
  const isLastPanelInView = useStoreOfTable((store) => store.indexOfLastPanelInView === indexOfPanel);

  return <ButtonOverPanel label={label} isShown={isLastPanelInView} onPress={onPress} />;
}
