import { useState, type ReactNode } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';

interface PropertiesOfBarOfPlay {
  children: ReactNode;
}

export function BarOfPlay({ children }: PropertiesOfBarOfPlay) {
  const language = useStoreOfTable((store) => store.language);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const [isLeaving, setIsLeaving] = useState(false);
  const texts = TEXTS_OF_TABLE[language];

  if (isLeaving) {
    return (
      <BarAfterWait key="leaving">
        <Button label={texts.buttonToStay} look="quiet" onPress={() => setIsLeaving(false)} />
        <Button label={texts.buttonToLeaveRound} onPress={backToSetup} />
      </BarAfterWait>
    );
  }

  return (
    <BarAfterWait key="playing">
      <ButtonOfIcon picture={pictureOfClose} label={texts.labelToLeaveRound} onPress={() => setIsLeaving(true)} />
      {children}
    </BarAfterWait>
  );
}
