import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListOfScores } from '@/00_shared/05_components/ListOfScores.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import type { TextsOfRumor } from '@/01_game_rumor/01_types/textsOfRumor.ts';
import { TEXTS_OF_RUMOR } from '@/01_game_rumor/02_constants/textsOfRumor.ts';
import { countOfAuthorsFound, goToNextRumor, isOnLastRumor } from '@/01_game_rumor/03_functions_pure/stateOfRumor.ts';
import { useStoreOfRumor } from '@/01_game_rumor/06_stores/storeOfRumor.ts';

interface PropertiesOfScreenOfAuthors {
  state: StateOfRumor;
  names: string[];
}

function rowsOfAuthors(state: StateOfRumor, names: string[], texts: TextsOfRumor) {
  const rows = [];
  for (const [position, { text, indexOfAuthor }] of state.pieces.entries()) {
    const isFound = state.accusations[position] === indexOfAuthor;
    const template = isFound ? texts.labelOfAuthorFound : texts.labelOfAuthorMissed;
    rows.push({ name: text, detail: fillTemplate(template, { name: names[indexOfAuthor] }), isHighlighted: !isFound });
  }
  return rows;
}

export function ScreenOfAuthors({ state, names }: PropertiesOfScreenOfAuthors) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfRumor((store) => store.change);
  const texts = TEXTS_OF_RUMOR[language];
  const labelOfFound = fillTemplate(texts.labelOfFound, {
    name: names[state.rumors[state.indexOfRumor].indexOfStar],
    count: countOfAuthorsFound(state),
    total: state.pieces.length,
  });

  return (
    <>
      <Panel title={texts.titleOfReveal} subtitle={labelOfFound}>
        <Card title={texts.labelOfAuthors}>
          <ListOfScores rows={rowsOfAuthors(state, names, texts)} />
        </Card>
      </Panel>
      <BarOfPlay>
        <Button
          label={isOnLastRumor(state) ? TEXTS_OF_TABLE[language].buttonToSeeResults : texts.buttonToNextRumor}
          onPress={() => change(goToNextRumor)}
        />
      </BarOfPlay>
    </>
  );
}
