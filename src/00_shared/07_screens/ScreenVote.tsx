import { useState, type ReactNode } from 'react';
import type { EndingOfGame } from '@/00_shared/01_types/textsOfGame.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { linesOfPlayers } from '@/00_shared/03_functions_pure/linesOfPlayers.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { ListOfEndings } from '@/00_shared/05_components/ListOfEndings.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { CardOfSteps } from '@/00_shared/07_screens/CardOfSteps.tsx';

type StateOfRoles = 'secret' | 'asked' | 'revealed';

interface PropertiesOfScreenVote {
  title: string;
  subtitle?: string;
  endings: EndingOfGame[];
  children?: ReactNode;
}

export function ScreenVote({ title, subtitle, endings, children }: PropertiesOfScreenVote) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const [stateOfRoles, setStateOfRoles] = useState<StateOfRoles>('secret');
  const texts = TEXTS_OF_TABLE[language];

  if (round === null) return null;

  if (stateOfRoles === 'revealed') {
    const names = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
    return (
      <>
        <Panel key="revealed" title={texts.labelOfRolesRevealed}>
          <Card>
            <ListNumbered lines={linesOfPlayers(round, names, texts)} />
          </Card>
          <Card title={texts.labelOfEndings}>
            <ListOfEndings endings={endings} />
          </Card>
          {children}
        </Panel>
        <BarAfterWait key="revealed-bar">
          <Button label={texts.buttonToStartNewRound} look="success" onPress={backToSetup} />
        </BarAfterWait>
      </>
    );
  }

  return (
    <>
      <Panel key="secret" title={title} subtitle={subtitle}>
        {children}
        <CardOfSteps steps={round.steps} />
        <CardOfRoles rolesInPlay={round.rolesInPlay} />
      </Panel>
      {stateOfRoles === 'secret' ? (
        <BarOfPlay key="secret-bar">
          <Button label={texts.buttonToRevealRoles} onPress={() => setStateOfRoles('asked')} />
        </BarOfPlay>
      ) : (
        <BarAfterWait key="asked-bar">
          <Button label={texts.buttonToWait} look="quiet" onPress={() => setStateOfRoles('secret')} />
          <Button label={texts.buttonToConfirmReveal} onPress={() => setStateOfRoles('revealed')} />
        </BarAfterWait>
      )}
    </>
  );
}
