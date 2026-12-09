import type { Game } from '@/00-shared/01-types/game.ts';
import { MINIMUM_COUNT_OF_PLAYERS } from '@/00-shared/02-constants/players.ts';
import { nameOfPlayerByDefault } from '@/00-shared/03-functions-pure/namesOfPlayers.ts';
import { randomNumber } from '@/00-shared/04-functions-external/randomNumber.ts';
import { Button } from '@/00-shared/05-components/Button.tsx';
import { Card } from '@/00-shared/05-components/Card.tsx';
import { ChoiceField } from '@/00-shared/05-components/ChoiceField.tsx';
import { TextField } from '@/00-shared/05-components/TextField.tsx';
import { useStoreOfTable } from '@/00-shared/06-stores/storeOfTable.ts';
import './ScreenSetup.css';

interface PropertiesOfScreenSetup {
  games: Game[];
}

function namesOfGames(games: Game[]): string[] {
  const names: string[] = [];
  for (const game of games) {
    names.push(game.name);
  }
  return names;
}

export function ScreenSetup({ games }: PropertiesOfScreenSetup) {
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfGame = useStoreOfTable((store) => store.indexOfGame);
  const renamePlayer = useStoreOfTable((store) => store.renamePlayer);
  const addPlayer = useStoreOfTable((store) => store.addPlayer);
  const removePlayer = useStoreOfTable((store) => store.removePlayer);
  const chooseGame = useStoreOfTable((store) => store.chooseGame);
  const startRound = useStoreOfTable((store) => store.startRound);
  const canRemovePlayer = namesOfPlayers.length > MINIMUM_COUNT_OF_PLAYERS;

  function dealRound() {
    const game = games[indexOfGame];
    startRound(game.dealRound(namesOfPlayers.length, randomNumber));
  }

  return (
    <Card title="🎲 La Table">
      <p className="screen-setup__label">Jeu</p>
      <ChoiceField choices={namesOfGames(games)} indexOfChoice={indexOfGame} onChoose={chooseGame} />

      <p className="screen-setup__label">Joueurs ({namesOfPlayers.length})</p>
      <div className="screen-setup__players">
        {namesOfPlayers.map((name, position) => (
          <div key={position} className="screen-setup__player">
            <TextField
              value={name}
              placeholder={nameOfPlayerByDefault(position)}
              onChange={(newName) => renamePlayer(position, newName)}
            />
            {canRemovePlayer ? <Button label="✕" look="danger" onPress={() => removePlayer(position)} /> : null}
          </div>
        ))}
      </div>

      <div className="screen-setup__buttons">
        <Button label="+ Ajouter un joueur" look="quiet" onPress={addPlayer} />
        <Button label="Lancer la manche" onPress={dealRound} />
      </div>
    </Card>
  );
}
