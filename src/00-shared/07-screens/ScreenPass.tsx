import { Button } from '@/00-shared/05-components/Button.tsx';
import { Card } from '@/00-shared/05-components/Card.tsx';
import { useStoreOfTable } from '@/00-shared/06-stores/storeOfTable.ts';
import './ScreenPass.css';

export function ScreenPass() {
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);
  const revealCard = useStoreOfTable((store) => store.revealCard);

  return (
    <Card title="Donne le téléphone à :">
      <p className="screen-pass__player">{namesOfPlayers[indexOfPlayer]}</p>
      <p className="screen-pass__turn">
        Tour de passage : {indexOfPlayer + 1} / {namesOfPlayers.length}
      </p>
      <p className="screen-pass__hint">Prends le téléphone, regarde ton rôle en cachette, puis passe-le au suivant.</p>
      <Button label="Voir mon rôle" onPress={revealCard} />
    </Card>
  );
}
