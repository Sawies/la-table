import { useState, type ReactNode } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { linesOfPlayers } from '@/00_shared/03_functions_pure/linesOfPlayers.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';

interface PropertiesOfScreenVote {
  title: string;
  buttonBeforeReveal?: ReactNode;
  children?: ReactNode;
}

export function ScreenVote({ title, buttonBeforeReveal, children }: PropertiesOfScreenVote) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const [areRolesShown, setAreRolesShown] = useState(false);
  const texts = TEXTS_OF_TABLE[language];

  if (round === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);

  return (
    <>
      <Panel title={title}>
        {children}
        <CardOfText title={texts.labelOfTaskOfVote} text={round.taskOfVote} />
        <Card title={texts.labelOfRolesRevealed}>
          {areRolesShown ? (
            <ListNumbered lines={linesOfPlayers(round, names, texts)} />
          ) : (
            <Button label={texts.buttonToRevealRoles} look="quiet" onPress={() => setAreRolesShown(true)} />
          )}
        </Card>
        {areRolesShown ? null : <CardOfRoles rolesInPlay={round.rolesInPlay} />}
      </Panel>
      <BarAfterWait>
        {areRolesShown ? null : buttonBeforeReveal}
        <Button label={texts.buttonToStartNewRound} look="success" onPress={backToSetup} />
      </BarAfterWait>
    </>
  );
}
