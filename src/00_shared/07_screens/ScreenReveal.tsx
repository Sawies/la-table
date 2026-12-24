import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';
import { CardOfPlayer } from '@/00_shared/07_screens/CardOfPlayer.tsx';

export function ScreenReveal() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);
  const round = useStoreOfTable((store) => store.round);
  const passToNextPlayer = useStoreOfTable((store) => store.passToNextPlayer);
  const texts = TEXTS_OF_TABLE[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);

  if (round === null) return null;
  const isLastPlayer = indexOfPlayer + 1 >= namesOfPlayers.length;

  return (
    <>
      <Panel title={filledNames[indexOfPlayer]} isContentCentered>
        <CardOfPlayer card={round.cards[indexOfPlayer]} />
      </Panel>
      <BarAfterWait>
        <Button
          label={isLastPlayer ? texts.buttonToHideAndStart : texts.buttonToHideAndPass}
          onPress={passToNextPlayer}
        />
      </BarAfterWait>
    </>
  );
}
