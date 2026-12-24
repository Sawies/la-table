import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import { picturesWithLabels } from '@/01_game_detectives/03_functions_pure/picturesWithLabels.ts';
import { goToNextPicture } from '@/01_game_detectives/03_functions_pure/stateOfDetectives.ts';
import { GridOfPictures } from '@/01_game_detectives/05_components/GridOfPictures.tsx';

interface PropertiesOfScreenToShowPicture {
  state: StateOfDetectives;
  names: string[];
  onChange: (state: StateOfDetectives) => void;
}

export function ScreenToShowPicture({ state, names, onChange }: PropertiesOfScreenToShowPicture) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_DETECTIVES[language];
  const name = names[state.turns[state.indexOfTurn].indexOfPlayer];
  const { picture } = state.picturesPlayed[state.indexOfTurn];

  return (
    <>
      <Panel title={fillTemplate(texts.titleOfPicturePlayed, { name })}>
        <GridOfPictures pictures={picturesWithLabels([picture], texts.labelOfPicture)} countOfColumns={1} />
        <CardOfText title={texts.steps.showPicture.title} text={texts.steps.showPicture.text} />
      </Panel>
      <BarOfPlay>
        <Button label={TEXTS_OF_TABLE[language].buttonToNextTurn} onPress={() => onChange(goToNextPicture(state))} />
      </BarOfPlay>
    </>
  );
}
