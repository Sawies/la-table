import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import { TEXTS_OF_RUMOR } from '@/01_game_rumor/02_constants/textsOfRumor.ts';
import { linesOfStory } from '@/01_game_rumor/03_functions_pure/linesOfStory.ts';
import { startAccusing } from '@/01_game_rumor/03_functions_pure/stateOfRumor.ts';
import { StoryOfRumor } from '@/01_game_rumor/05_components/StoryOfRumor.tsx';
import { useStoreOfRumor } from '@/01_game_rumor/06_stores/storeOfRumor.ts';

interface PropertiesOfScreenToReadRumor {
  state: StateOfRumor;
  names: string[];
}

export function ScreenToReadRumor({ state, names }: PropertiesOfScreenToReadRumor) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfRumor((store) => store.change);
  const texts = TEXTS_OF_RUMOR[language];
  const star = names[state.rumors[state.indexOfRumor].indexOfStar];

  return (
    <>
      <Panel title={texts.titleOfRumor} subtitle={fillTemplate(texts.subtitleOfRumor, { name: star })}>
        <StoryOfRumor lines={linesOfStory(state.pieces, star, texts)} />
        <CardOfText title={texts.steps.findAuthors.title} text={texts.steps.findAuthors.text} />
      </Panel>
      <BarOfPlay>
        <Button label={texts.buttonToAccuse} onPress={() => change(startAccusing)} />
      </BarOfPlay>
    </>
  );
}
