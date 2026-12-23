import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { nameOfPlayerByDefault, namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { TextField } from '@/00_shared/05_components/TextField.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import pictureOfPlus from '@/00_shared/05_components/assets/icons/plus.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonOfStart } from '@/00_shared/07_screens/ButtonOfStart.tsx';
import { CardOfRegulars } from '@/00_shared/07_screens/CardOfRegulars.tsx';
import './ContentOfPlayers.css';

interface PropertiesOfContentOfPlayers {
  game: Game;
}

export function ContentOfPlayers({ game }: PropertiesOfContentOfPlayers) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const renamePlayer = useStoreOfTable((store) => store.renamePlayer);
  const addPlayer = useStoreOfTable((store) => store.addPlayer);
  const removePlayer = useStoreOfTable((store) => store.removePlayer);
  const texts = TEXTS_OF_TABLE[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const canRemovePlayer = namesOfPlayers.length > game.minimumCountOfPlayers;

  function freeSeat(position: number) {
    if (canRemovePlayer) removePlayer(position);
    else renamePlayer(position, '');
  }

  return (
    <>
      <Card title={fillTemplate(texts.labelOfPlayers, { count: namesOfPlayers.length })}>
        {namesOfPlayers.map((name, position) => (
          <div key={position} className="content-of-players__player">
            <TextField
              value={name}
              placeholder={nameOfPlayerByDefault(position, texts.nameOfPlayerByDefault)}
              onChange={(newName) => renamePlayer(position, newName)}
            />
            {canRemovePlayer || name !== '' ? (
              <ButtonOfIcon
                picture={pictureOfClose}
                look="danger"
                label={fillTemplate(texts.labelToRemovePlayer, { name: filledNames[position] })}
                onPress={() => freeSeat(position)}
              />
            ) : null}
          </div>
        ))}
        <Button label={texts.buttonToAddPlayer} look="quiet" picture={pictureOfPlus} onPress={addPlayer} />
      </Card>
      <CardOfRegulars />
      <ButtonOfStart game={game} />
    </>
  );
}
