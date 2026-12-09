import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ScreenPass.css';

export function ScreenPass() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);
  const revealCard = useStoreOfTable((store) => store.revealCard);
  const texts = TEXTS_OF_TABLE[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);

  return (
    <Card title={texts.titleOfPass}>
      <p className="screen-pass__player">{filledNames[indexOfPlayer]}</p>
      <p className="screen-pass__turn">
        {fillTemplate(texts.labelOfTurn, { position: indexOfPlayer + 1, count: filledNames.length })}
      </p>
      <p className="screen-pass__hint">{texts.hintOfPass}</p>
      <Button label={texts.buttonToSeeRole} onPress={revealCard} />
    </Card>
  );
}
