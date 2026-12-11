import type { Game } from '@/00_shared/01_types/game.ts';
import { NAMES_OF_BACKGROUNDS } from '@/00_shared/02_constants/backgrounds.ts';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfGame } from '@/00_shared/05_components/CardOfGame.tsx';
import { TabsOfChoices } from '@/00_shared/05_components/TabsOfChoices.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfContentOfGames {
  games: Game[];
}

function namesOfLanguages(): string[] {
  const names: string[] = [];
  for (const language of LANGUAGES) {
    names.push(TEXTS_OF_TABLE[language].nameOfLanguage);
  }
  return names;
}

export function ContentOfGames({ games }: PropertiesOfContentOfGames) {
  const language = useStoreOfTable((store) => store.language);
  const background = useStoreOfTable((store) => store.background);
  const indexOfGame = useStoreOfTable((store) => store.indexOfGame);
  const chooseLanguage = useStoreOfTable((store) => store.chooseLanguage);
  const chooseBackground = useStoreOfTable((store) => store.chooseBackground);
  const chooseGame = useStoreOfTable((store) => store.chooseGame);
  const texts = TEXTS_OF_TABLE[language];

  const namesOfBackgrounds: string[] = [];
  for (const nameOfBackground of NAMES_OF_BACKGROUNDS) {
    namesOfBackgrounds.push(texts.namesOfBackgrounds[nameOfBackground]);
  }

  return (
    <>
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
      <Card title={texts.labelOfLanguage}>
        <TabsOfChoices
          label={texts.labelOfLanguage}
          choices={namesOfLanguages()}
          indexOfChoice={LANGUAGES.indexOf(language)}
          onChoose={(indexOfLanguage) => chooseLanguage(LANGUAGES[indexOfLanguage])}
        />
      </Card>
      <Card title={texts.labelOfBackground}>
        <TabsOfChoices
          label={texts.labelOfBackground}
          choices={namesOfBackgrounds}
          indexOfChoice={NAMES_OF_BACKGROUNDS.indexOf(background)}
          onChoose={(indexOfBackground) => chooseBackground(NAMES_OF_BACKGROUNDS[indexOfBackground])}
        />
      </Card>
    </>
  );
}
