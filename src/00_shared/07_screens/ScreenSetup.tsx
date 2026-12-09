import type { Game } from '@/00_shared/01_types/game.ts';
import type { Language } from '@/00_shared/01_types/language.ts';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { MINIMUM_COUNT_OF_PLAYERS } from '@/00_shared/02_constants/players.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { nameOfPlayerByDefault } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ChoiceField } from '@/00_shared/05_components/ChoiceField.tsx';
import { TextField } from '@/00_shared/05_components/TextField.tsx';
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

function namesOfGames(games: Game[], language: Language): string[] {
  const names: string[] = [];
  for (const game of games) {
    names.push(game.texts[language].name);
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
  const canRemovePlayer = namesOfPlayers.length > MINIMUM_COUNT_OF_PLAYERS;

  function dealRound() {
    const game = games[indexOfGame];
    startRound(game.dealRound(namesOfPlayers.length, language, randomNumber));
  }

  return (
    <Card title={texts.titleOfSetup}>
      <p className="screen-setup__label">{texts.labelOfLanguage}</p>
      <ChoiceField
        choices={namesOfLanguages()}
        indexOfChoice={LANGUAGES.indexOf(language)}
        onChoose={(indexOfLanguage) => chooseLanguage(LANGUAGES[indexOfLanguage])}
      />

      <p className="screen-setup__label">{texts.labelOfGame}</p>
      <ChoiceField choices={namesOfGames(games, language)} indexOfChoice={indexOfGame} onChoose={chooseGame} />

      <p className="screen-setup__label">{fillTemplate(texts.labelOfPlayers, { count: namesOfPlayers.length })}</p>
      <div className="screen-setup__players">
        {namesOfPlayers.map((name, position) => (
          <div key={position} className="screen-setup__player">
            <TextField
              value={name}
              placeholder={nameOfPlayerByDefault(position, texts.nameOfPlayerByDefault)}
              onChange={(newName) => renamePlayer(position, newName)}
            />
            {canRemovePlayer ? <Button label="✕" look="danger" onPress={() => removePlayer(position)} /> : null}
          </div>
        ))}
      </div>

      <div className="screen-setup__buttons">
        <Button label={texts.buttonToAddPlayer} look="quiet" onPress={addPlayer} />
        <Button label={texts.buttonToStartRound} onPress={dealRound} />
      </div>
    </Card>
  );
}
