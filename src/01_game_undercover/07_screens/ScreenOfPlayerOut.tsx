import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import { goOn } from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';
import { titleOfEnd, titleOfPlayerOut } from '@/01_game_undercover/03_functions_pure/titlesOfUndercover.ts';

interface PropertiesOfScreenOfPlayerOut {
  state: StateOfUndercover;
  names: string[];
  onChange: (state: StateOfUndercover) => void;
}

export function ScreenOfPlayerOut({ state, names, onChange }: PropertiesOfScreenOfPlayerOut) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_UNDERCOVER[language];

  return (
    <>
      <Panel title={titleOfPlayerOut(state, names, language)} subtitle={texts.labelOfPlayerOut}>
        <CardOfText
          title={texts.labelOfNext}
          text={state.winners === null ? texts.lineWhenRoundGoesOn : titleOfEnd(state, language)}
        />
      </Panel>
      <BarOfPlay>
        <Button label={texts.buttonToGoOn} onPress={() => onChange(goOn(state))} />
      </BarOfPlay>
    </>
  );
}
