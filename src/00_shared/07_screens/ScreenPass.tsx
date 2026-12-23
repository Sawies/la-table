import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { DotsOfProgress } from '@/00_shared/05_components/DotsOfProgress.tsx';
import { PanelOfPass } from '@/00_shared/05_components/PanelOfPass.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';

export function ScreenPass() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);
  const revealCard = useStoreOfTable((store) => store.revealCard);
  const texts = TEXTS_OF_TABLE[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const labelOfTurn = fillTemplate(texts.labelOfTurn, { position: indexOfPlayer + 1, count: filledNames.length });

  return (
    <>
      <PanelOfPass
        title={texts.titleOfPass}
        subtitle={labelOfTurn}
        name={filledNames[indexOfPlayer]}
        hint={texts.hintOfPass}>
        <DotsOfProgress count={filledNames.length} indexOfCurrent={indexOfPlayer} label={labelOfTurn} />
      </PanelOfPass>
      <BarOfPlay>
        <Button label={texts.buttonToSeeRole} onPress={revealCard} />
      </BarOfPlay>
    </>
  );
}
