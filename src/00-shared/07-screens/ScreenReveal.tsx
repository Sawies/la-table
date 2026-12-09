import { BoxOfRole } from '@/00-shared/05-components/BoxOfRole.tsx';
import { Button } from '@/00-shared/05-components/Button.tsx';
import { Card } from '@/00-shared/05-components/Card.tsx';
import { useStoreOfTable } from '@/00-shared/06-stores/storeOfTable.ts';

export function ScreenReveal() {
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);
  const round = useStoreOfTable((store) => store.round);
  const passToNextPlayer = useStoreOfTable((store) => store.passToNextPlayer);

  if (round === null) return null;

  return (
    <Card title={namesOfPlayers[indexOfPlayer]}>
      <BoxOfRole card={round.cards[indexOfPlayer]} />
      <Button label="Cacher et passer au suivant" onPress={passToNextPlayer} />
    </Card>
  );
}
