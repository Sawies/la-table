import { MINIMUM_COUNT_OF_PLAYERS } from '@/00_shared/02_constants/players.ts';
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
import { CardOfRegulars } from '@/00_shared/07_screens/CardOfRegulars.tsx';
import './ContentOfPlayers.css';

export function ContentOfPlayers() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const renamePlayer = useStoreOfTable((store) => store.renamePlayer);
  const addPlayer = useStoreOfTable((store) => store.addPlayer);
  const freeSeat = useStoreOfTable((store) => store.freeSeat);
  const texts = TEXTS_OF_TABLE[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const canRemovePlayer = namesOfPlayers.length > MINIMUM_COUNT_OF_PLAYERS;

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
    </>
  );
}
