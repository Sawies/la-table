import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { BarOfActions } from '@/00_shared/05_components/BarOfActions.tsx';
import { BoxOfRole } from '@/00_shared/05_components/BoxOfRole.tsx';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

export function ScreenReveal() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);
  const round = useStoreOfTable((store) => store.round);
  const passToNextPlayer = useStoreOfTable((store) => store.passToNextPlayer);
  const texts = TEXTS_OF_TABLE[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);

  if (round === null) return null;
  const card = round.cards[indexOfPlayer];
  const isLastPlayer = indexOfPlayer + 1 >= namesOfPlayers.length;
  const lineOfTheme = card.theme === null ? null : fillTemplate(texts.labelOfTheme, { theme: card.theme });

  return (
    <>
      <Panel title={filledNames[indexOfPlayer]} isContentCentered>
        <BoxOfRole
          card={card}
          lineOfTheme={lineOfTheme}
          labelOfRole={texts.labelOfRole}
          labelOfWord={texts.labelOfWord}
          labelOfNoWord={texts.labelOfNoWord}
          labelOfMission={texts.labelOfMission}
        />
      </Panel>
      <BarOfActions>
        <Button
          label={isLastPlayer ? texts.buttonToHideAndStart : texts.buttonToHideAndPass}
          onPress={passToNextPlayer}
        />
      </BarOfActions>
    </>
  );
}
