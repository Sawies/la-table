import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';

export function ButtonsOfEnd() {
  const language = useStoreOfTable((store) => store.language);
  const gameInPlay = useStoreOfTable((store) => store.gameInPlay);
  const startGame = useStoreOfTable((store) => store.startGame);
  const backToGames = useStoreOfTable((store) => store.backToGames);
  const texts = TEXTS_OF_TABLE[language];

  if (gameInPlay === null) return null;

  return (
    <BarAfterWait isBare>
      <Button label={texts.buttonToChangeGame} onPress={backToGames} />
      <Button label={texts.buttonToPlayAgain} onPress={() => startGame(gameInPlay)} />
    </BarAfterWait>
  );
}
