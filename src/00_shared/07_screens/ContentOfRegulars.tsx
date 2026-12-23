import { useState } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { positionOfName, regularsAway } from '@/00_shared/03_functions_pure/regulars.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ChipsOfNames, type ChipOfName } from '@/00_shared/05_components/ChipsOfNames.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonOfStart } from '@/00_shared/07_screens/ButtonOfStart.tsx';
import './ContentOfRegulars.css';

interface PropertiesOfContentOfRegulars {
  game: Game;
}

export function ContentOfRegulars({ game }: PropertiesOfContentOfRegulars) {
  const language = useStoreOfTable((store) => store.language);
  const regulars = useStoreOfTable((store) => store.regulars);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const seatRegular = useStoreOfTable((store) => store.seatRegular);
  const freeSeat = useStoreOfTable((store) => store.freeSeat);
  const forgetRegular = useStoreOfTable((store) => store.forgetRegular);
  const [isForgetting, setIsForgetting] = useState(false);
  const texts = TEXTS_OF_TABLE[language];
  const namesAway = regularsAway(regulars, namesOfPlayers);

  function chipToForget(name: string): ChipOfName {
    return { name, label: fillTemplate(texts.labelToForget, { name }), look: 'danger' };
  }

  function chipToSeat(name: string): ChipOfName {
    if (namesAway.includes(name)) return { name, label: fillTemplate(texts.labelToSeat, { name }), look: 'quiet' };
    return { name, label: fillTemplate(texts.labelToRemovePlayer, { name }), look: 'chosen' };
  }

  function changeSeatOf(name: string) {
    const position = positionOfName(namesOfPlayers, name);
    if (position === -1) seatRegular(name);
    else freeSeat(position, game.minimumCountOfPlayers);
  }

  function forget(name: string) {
    forgetRegular(name);
    if (namesAway.length === 1) setIsForgetting(false);
  }

  if (regulars.length === 0) {
    return (
      <Card>
        <p className="content-of-regulars__hint">{texts.hintWithoutRegulars}</p>
      </Card>
    );
  }

  return (
    <>
      <Card title={isForgetting ? texts.titleWhenForgetting : texts.titleOfRegulars}>
        {isForgetting ? null : <p className="content-of-regulars__hint">{texts.hintOfRegulars}</p>}
        <ChipsOfNames
          chips={isForgetting ? namesAway.map(chipToForget) : regulars.map(chipToSeat)}
          onChoose={isForgetting ? forget : changeSeatOf}
        />
        {namesAway.length === 0 ? null : (
          <Button
            label={isForgetting ? texts.buttonToStopForgetting : texts.buttonToForget}
            look="quiet"
            onPress={() => setIsForgetting(!isForgetting)}
          />
        )}
      </Card>
      <ButtonOfStart game={game} />
    </>
  );
}
