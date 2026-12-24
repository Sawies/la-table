import { useState } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOverPanel } from '@/00_shared/05_components/ButtonOverPanel.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { CardOfPlayer } from '@/00_shared/07_screens/CardOfPlayer.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { CardOfRules } from '@/00_shared/07_screens/CardOfRules.tsx';

interface PropertiesOfContentOfReminder {
  game: Game;
  onHide: () => void;
}

export function ContentOfReminder({ game, onHide }: PropertiesOfContentOfReminder) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const [indexOfPlayer, setIndexOfPlayer] = useState<number | null>(null);
  const [isCardShown, setIsCardShown] = useState(false);
  const texts = TEXTS_OF_TABLE[language];
  const names = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);

  if (round === null) return <CardOfRules game={game} />;

  if (indexOfPlayer === null) {
    return (
      <>
        <Card title={texts.titleOfForgottenCard}>
          <p>{texts.hintOfForgottenCard}</p>
          <ButtonsOfPlayers
            buttons={names.map((name) => ({ name, isHighlighted: false }))}
            onChoose={setIndexOfPlayer}
          />
        </Card>
        <CardOfRules game={game} />
        <CardOfRoles rolesInPlay={round.rolesInPlay} />
      </>
    );
  }

  if (!isCardShown) {
    return (
      <>
        <CardOfText
          title={names[indexOfPlayer]}
          text={fillTemplate(texts.lineBeforeCard, { name: names[indexOfPlayer] })}
        />
        <Button label={texts.buttonToSeeRole} onPress={() => setIsCardShown(true)} />
        <Button label={texts.buttonToGoBack} look="quiet" onPress={() => setIndexOfPlayer(null)} />
      </>
    );
  }

  return (
    <>
      <CardOfPlayer card={round.cards[indexOfPlayer]} />
      <ButtonOverPanel label={texts.buttonToHideCard} onPress={onHide} />
    </>
  );
}
