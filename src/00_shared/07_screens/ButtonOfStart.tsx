import type { Game, GameOfPlay, GameOfRoles } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { readSavedNamesSeen, writeSavedNamesSeen } from '@/00_shared/04_functions_external/storageOfNamesSeen.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ButtonOfStart.css';

interface PropertiesOfButtonOfStart {
  game: Game;
}

export function ButtonOfStart({ game }: PropertiesOfButtonOfStart) {
  const language = useStoreOfTable((store) => store.language);
  const countOfPlayers = useStoreOfTable((store) => store.namesOfPlayers.length);
  const optionsOfGames = useStoreOfTable((store) => store.optionsOfGames);
  const startRound = useStoreOfTable((store) => store.startRound);
  const startPlay = useStoreOfTable((store) => store.startPlay);
  const texts = TEXTS_OF_TABLE[language];
  const hasEnoughPlayers = countOfPlayers >= game.minimumCountOfPlayers;

  if (game.kind === 'without_phone') {
    return <p className="button-of-start__missing">{texts.labelOfGameWithoutPhone}</p>;
  }

  function startGame(game: GameOfRoles | GameOfPlay) {
    const namesSeen = readSavedNamesSeen(game.id, language);
    const options = valuesOfOptionsCompleted(game.options, optionsOfGames[game.id]);
    if (game.kind === 'roles') {
      const round = game.dealRound(countOfPlayers, language, options, namesSeen, randomNumber);
      writeSavedNamesSeen(game.id, language, round.namesSeenAfter);
      startRound(round);
      return;
    }
    const namesSeenAfter = game.startPlay(countOfPlayers, language, options, namesSeen, randomNumber);
    writeSavedNamesSeen(game.id, language, namesSeenAfter);
    startPlay();
  }

  return (
    <div className={hasEnoughPlayers ? 'button-of-start button-of-start--ready' : 'button-of-start'}>
      {hasEnoughPlayers ? (
        <Button
          label={fillTemplate(texts.buttonToStartRound, { count: countOfPlayers })}
          onPress={() => startGame(game)}
        />
      ) : (
        <p className="button-of-start__missing">
          {fillTemplate(texts.labelOfMissingPlayers, { count: game.minimumCountOfPlayers })}
        </p>
      )}
    </div>
  );
}
