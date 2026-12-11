import type { Game } from '@/00_shared/01_types/game.ts';
import { MINIMUM_COUNT_OF_PLAYERS } from '@/00_shared/02_constants/players.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { nameOfPlayerByDefault, namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { TextField } from '@/00_shared/05_components/TextField.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import pictureOfPlus from '@/00_shared/05_components/assets/icons/plus.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ContentOfTable.css';

interface PropertiesOfContentOfTable {
  games: Game[];
}

export function ContentOfTable({ games }: PropertiesOfContentOfTable) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfGame = useStoreOfTable((store) => store.indexOfGame);
  const renamePlayer = useStoreOfTable((store) => store.renamePlayer);
  const addPlayer = useStoreOfTable((store) => store.addPlayer);
  const removePlayer = useStoreOfTable((store) => store.removePlayer);
  const startRound = useStoreOfTable((store) => store.startRound);
  const startPlay = useStoreOfTable((store) => store.startPlay);
  const texts = TEXTS_OF_TABLE[language];
  const game = games[indexOfGame];
  const textsOfGame = game.texts[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const canRemovePlayer = namesOfPlayers.length > MINIMUM_COUNT_OF_PLAYERS;

  function startGame() {
    if (game.kind === 'roles') {
      startRound(game.dealRound(namesOfPlayers.length, language, randomNumber));
      return;
    }
    game.startPlay(namesOfPlayers.length, language, randomNumber);
    startPlay();
  }

  return (
    <>
      <Card title={game.emoji + ' ' + textsOfGame.name + ' · ' + texts.labelOfRules}>
        <ListNumbered lines={textsOfGame.rules} />
      </Card>
      <Card title={fillTemplate(texts.labelOfPlayers, { count: namesOfPlayers.length })}>
        {namesOfPlayers.map((name, position) => (
          <div key={position} className="content-of-table__player">
            <TextField
              value={name}
              placeholder={nameOfPlayerByDefault(position, texts.nameOfPlayerByDefault)}
              onChange={(newName) => renamePlayer(position, newName)}
            />
            {canRemovePlayer ? (
              <ButtonOfIcon
                picture={pictureOfClose}
                look="danger"
                label={fillTemplate(texts.labelToRemovePlayer, { name: filledNames[position] })}
                onPress={() => removePlayer(position)}
              />
            ) : null}
          </div>
        ))}
        <Button label={texts.buttonToAddPlayer} look="quiet" picture={pictureOfPlus} onPress={addPlayer} />
      </Card>
      <div className="content-of-table__start">
        <Button label={texts.buttonToStartRound} onPress={startGame} />
      </div>
    </>
  );
}
