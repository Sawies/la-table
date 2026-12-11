import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { BarOfActions } from '@/00_shared/05_components/BarOfActions.tsx';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { DotsOfProgress } from '@/00_shared/05_components/DotsOfProgress.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ScreenPass.css';

export function ScreenPass() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);
  const revealCard = useStoreOfTable((store) => store.revealCard);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const texts = TEXTS_OF_TABLE[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const labelOfTurn = fillTemplate(texts.labelOfTurn, { position: indexOfPlayer + 1, count: filledNames.length });

  return (
    <>
      <Panel title={texts.titleOfPass} subtitle={labelOfTurn} isContentCentered>
        <DotsOfProgress count={filledNames.length} indexOfCurrent={indexOfPlayer} label={labelOfTurn} />
        <p className="screen-pass__player">{filledNames[indexOfPlayer]}</p>
        <p className="screen-pass__hint">{texts.hintOfPass}</p>
      </Panel>
      <BarOfActions>
        <ButtonOfIcon picture={pictureOfClose} label={texts.labelToLeaveRound} onPress={backToSetup} />
        <Button label={texts.buttonToSeeRole} onPress={revealCard} />
      </BarOfActions>
    </>
  );
}
