import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenVote } from '@/00_shared/07_screens/ScreenVote.tsx';

export function ScreenEnd() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const texts = TEXTS_OF_TABLE[language];

  if (round === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);

  return (
    <ScreenVote
      title={texts.titleOfStart}
      subtitle={fillTemplate(texts.labelOfFirstPlayer, { name: names[round.orderOfPlayers[0]] })}>
      <CardOfText title={texts.labelOfTaskOfTurn} text={round.taskOfTurn} />
    </ScreenVote>
  );
}
