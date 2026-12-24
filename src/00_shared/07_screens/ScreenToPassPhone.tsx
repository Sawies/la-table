import type { ReactNode } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { PanelOfPass } from '@/00_shared/05_components/PanelOfPass.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';

interface PropertiesOfScreenToPassPhone {
  subtitle: string;
  name: string;
  hint: string;
  labelOfButton: string;
  onPress: () => void;
  children?: ReactNode;
}

export function ScreenToPassPhone({
  subtitle,
  name,
  hint,
  labelOfButton,
  onPress,
  children,
}: PropertiesOfScreenToPassPhone) {
  const language = useStoreOfTable((store) => store.language);

  return (
    <>
      <PanelOfPass title={TEXTS_OF_TABLE[language].titleOfPass} subtitle={subtitle} name={name} hint={hint}>
        {children}
      </PanelOfPass>
      <BarOfPlay>
        <Button label={labelOfButton} onPress={onPress} />
      </BarOfPlay>
    </>
  );
}
