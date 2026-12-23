import { Fragment } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import { ButtonOfStart } from '@/00_shared/07_screens/ButtonOfStart.tsx';
import { CardOfOptions } from '@/00_shared/07_screens/CardOfOptions.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { CardOfRules } from '@/00_shared/07_screens/CardOfRules.tsx';

interface PropertiesOfContentOfRound {
  game: Game;
}

export function ContentOfRound({ game }: PropertiesOfContentOfRound) {
  return (
    <Fragment key={game.id}>
      <CardOfOptions game={game} />
      <CardOfRules game={game} />
      {game.kind === 'roles' ? <CardOfRoles game={game} /> : null}
      <ButtonOfStart game={game} />
    </Fragment>
  );
}
