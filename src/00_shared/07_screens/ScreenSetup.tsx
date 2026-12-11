import type { Game } from '@/00_shared/01_types/game.ts';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { MINIMUM_COUNT_OF_PLAYERS } from '@/00_shared/02_constants/players.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { nameOfPlayerByDefault, namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfGame } from '@/00_shared/05_components/CardOfGame.tsx';
import { FrameOfScreen } from '@/00_shared/05_components/FrameOfScreen.tsx';
import { TabsOfChoices } from '@/00_shared/05_components/TabsOfChoices.tsx';
import { TextField } from '@/00_shared/05_components/TextField.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import pictureOfPlus from '@/00_shared/05_components/assets/icons/plus.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ScreenSetup.css';

interface PropertiesOfScreenSetup {
  games: Game[];
}

function namesOfLanguages(): string[] {
  const names: string[] = [];
  for (const language of LANGUAGES) {
    names.push(TEXTS_OF_TABLE[language].nameOfLanguage);
  }
  return names;
}

export function ScreenSetup({ games }: PropertiesOfScreenSetup) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const indexOfGame = useStoreOfTable((store) => store.indexOfGame);
  const chooseLanguage = useStoreOfTable((store) => store.chooseLanguage);
  const renamePlayer = useStoreOfTable((store) => store.renamePlayer);
  const addPlayer = useStoreOfTable((store) => store.addPlayer);
  const removePlayer = useStoreOfTable((store) => store.removePlayer);
  const chooseGame = useStoreOfTable((store) => store.chooseGame);
  const startRound = useStoreOfTable((store) => store.startRound);
  const texts = TEXTS_OF_TABLE[language];
  const filledNames = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const canRemovePlayer = namesOfPlayers.length > MINIMUM_COUNT_OF_PLAYERS;

  function dealRound() {
    const game = games[indexOfGame];
    startRound(game.dealRound(namesOfPlayers.length, language, randomNumber));
  }

  return (
    <FrameOfScreen
      title={texts.titleOfSetup}
      subtitle={texts.hintOfSetup}
      aside={
        <TabsOfChoices
          label={texts.labelOfLanguage}
          choices={namesOfLanguages()}
          indexOfChoice={LANGUAGES.indexOf(language)}
          onChoose={(indexOfLanguage) => chooseLanguage(LANGUAGES[indexOfLanguage])}
        />
      }
      actions={<Button label={texts.buttonToStartRound} onPress={dealRound} />}>
      <section className="screen-setup__section">
        <h2 className="screen-setup__label">{texts.labelOfGame}</h2>
        {games.map((game, index) => (
          <CardOfGame
            key={index}
            emoji={game.emoji}
            name={game.texts[language].name}
            description={game.texts[language].description}
            isChosen={index === indexOfGame}
            onChoose={() => chooseGame(index)}
          />
        ))}
      </section>

      <Card title={fillTemplate(texts.labelOfPlayers, { count: namesOfPlayers.length })}>
        {namesOfPlayers.map((name, position) => (
          <div key={position} className="screen-setup__player">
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
    </FrameOfScreen>
  );
}
