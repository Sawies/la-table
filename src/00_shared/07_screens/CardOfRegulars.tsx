import { useState } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { regularsAway } from '@/00_shared/03_functions_pure/regulars.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ChipsOfNames } from '@/00_shared/05_components/ChipsOfNames.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import pictureOfPlus from '@/00_shared/05_components/assets/icons/plus.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

export function CardOfRegulars() {
  const language = useStoreOfTable((store) => store.language);
  const regulars = useStoreOfTable((store) => store.regulars);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const seatRegular = useStoreOfTable((store) => store.seatRegular);
  const forgetRegular = useStoreOfTable((store) => store.forgetRegular);
  const [isForgetting, setIsForgetting] = useState(false);
  const texts = TEXTS_OF_TABLE[language];
  const names = regularsAway(regulars, namesOfPlayers);

  if (names.length === 0) return null;

  return (
    <Card title={isForgetting ? texts.titleWhenForgetting : texts.titleOfRegulars}>
      <ChipsOfNames
        names={names}
        picture={isForgetting ? pictureOfClose : pictureOfPlus}
        look={isForgetting ? 'danger' : 'quiet'}
        labelOfName={(name) => fillTemplate(isForgetting ? texts.labelToForget : texts.labelToSeat, { name })}
        onChoose={isForgetting ? forgetRegular : seatRegular}
      />
      <Button
        label={isForgetting ? texts.buttonToStopForgetting : texts.buttonToForget}
        look="quiet"
        onPress={() => setIsForgetting(!isForgetting)}
      />
    </Card>
  );
}
