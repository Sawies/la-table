import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import { finishPlacing } from '@/01_game_detectives/03_functions_pure/stateOfDetectives.ts';

interface PropertiesOfScreenToPlaceOwnCards {
  state: StateOfDetectives;
  names: string[];
  countOfLaps: number;
  onChange: (state: StateOfDetectives) => void;
}

export function ScreenToPlaceOwnCards({ state, names, countOfLaps, onChange }: PropertiesOfScreenToPlaceOwnCards) {
  const language = useStoreOfTable((store) => store.language);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_DETECTIVES[language];
  const name = names[state.turns[state.indexOfTurn].indexOfPlayer];

  return (
    <>
      <Panel
        title={texts.steps.playWithRealCards.title}
        subtitle={fillTemplate(textsOfTable.labelOfFirstPlayer, { name })}>
        <CardOfText
          title={fillTemplate(texts.labelOfCountOfCards, { count: countOfLaps })}
          text={texts.steps.playWithRealCards.text}
        />
      </Panel>
      <BarOfPlay>
        <Button label={texts.buttonAfterOwnCard} onPress={() => onChange(finishPlacing(state))} />
      </BarOfPlay>
    </>
  );
}
