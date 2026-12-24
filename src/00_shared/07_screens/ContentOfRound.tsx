import { Fragment } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonOfStart } from '@/00_shared/07_screens/ButtonOfStart.tsx';
import { CardOfOptions } from '@/00_shared/07_screens/CardOfOptions.tsx';
import { CardOfPoints } from '@/00_shared/07_screens/CardOfPoints.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { CardOfRules } from '@/00_shared/07_screens/CardOfRules.tsx';
import './ContentOfRound.css';

interface PropertiesOfContentOfRound {
  game: Game;
}

export function ContentOfRound({ game }: PropertiesOfContentOfRound) {
  const language = useStoreOfTable((store) => store.language);
  const countOfPlayers = useStoreOfTable((store) => store.namesOfPlayers.length);
  const optionsOfGames = useStoreOfTable((store) => store.optionsOfGames);
  const options = valuesOfOptionsCompleted(game.options, optionsOfGames[game.id]);
  const countOfPlayersOfRound = Math.max(countOfPlayers, game.minimumCountOfPlayers);
  const { pointsOfCards } = game.texts[language];

  return (
    <Fragment key={game.id}>
      {game.kind === 'without_phone' ? (
        <p className="content-of-round__note">{TEXTS_OF_TABLE[language].labelOfGameWithoutPhone}</p>
      ) : null}
      <CardOfOptions game={game} countOfPlayers={countOfPlayersOfRound} />
      <CardOfRules game={game} />
      {pointsOfCards === undefined ? null : <CardOfPoints pointsOfCards={pointsOfCards} />}
      {game.kind === 'roles' ? (
        <CardOfRoles rolesInPlay={game.rolesInPlay(language, options, countOfPlayersOfRound)} />
      ) : null}
      {game.kind === 'without_phone' ? null : <ButtonOfStart game={game} />}
    </Fragment>
  );
}
