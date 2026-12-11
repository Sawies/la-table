import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { nameOfPlayerByDefault, namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { readSavedNamesSeen, writeSavedNamesSeen } from '@/00_shared/04_functions_external/storageOfNamesSeen.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { TextField } from '@/00_shared/05_components/TextField.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import pictureOfPlus from '@/00_shared/05_components/assets/icons/plus.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { CardOfOptions } from '@/00_shared/07_screens/CardOfOptions.tsx';
import './ContentOfTable.css';

interface PropertiesOfContentOfTable {
  games: Game[];
}

export function ContentOfTable({ games }: PropertiesOfContentOfTable) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const idOfGame = useStoreOfTable((store) => store.idOfGame);
  const optionsOfGames = useStoreOfTable((store) => store.optionsOfGames);
  const renamePlayer = useStoreOfTable((store) => store.renamePlayer);
  const addPlayer = useStoreOfTable((store) => store.addPlayer);
  const removePlayer = useStoreOfTable((store) => store.removePlayer);
  const startRound = useStoreOfTable((store) => store.startRound);
  const startPlay = useStoreOfTable((store) => store.startPlay);
  const texts = TEXTS_OF_TABLE[language];
  const game = games[indexOfGameWithId(games, idOfGame)];
  const textsOfGame = game.texts[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const canRemovePlayer = namesOfPlayers.length > game.minimumCountOfPlayers;
  const hasEnoughPlayers = namesOfPlayers.length >= game.minimumCountOfPlayers;

  function startGame() {
    const namesSeen = readSavedNamesSeen(game.id, language);
    const options = valuesOfOptionsCompleted(game.options, optionsOfGames[game.id]);
    if (game.kind === 'roles') {
      const round = game.dealRound(namesOfPlayers.length, language, options, namesSeen, randomNumber);
      writeSavedNamesSeen(game.id, language, round.namesSeenAfter);
      startRound(round);
      return;
    }
    const namesSeenAfter = game.startPlay(namesOfPlayers.length, language, options, namesSeen, randomNumber);
    writeSavedNamesSeen(game.id, language, namesSeenAfter);
    startPlay();
  }

  return (
    <>
      <Card title={game.emoji + ' ' + textsOfGame.name + ' · ' + texts.labelOfRules}>
        <ListNumbered lines={textsOfGame.rules} />
      </Card>
      <CardOfOptions game={game} />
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
        {hasEnoughPlayers ? (
          <Button label={texts.buttonToStartRound} onPress={startGame} />
        ) : (
          <p className="content-of-table__missing">
            {fillTemplate(texts.labelOfMissingPlayers, { count: game.minimumCountOfPlayers })}
          </p>
        )}
      </div>
    </>
  );
}
