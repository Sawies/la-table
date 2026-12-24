import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfSameWave } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import { SCALES_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/scalesOfSameWave.ts';
import { TEXTS_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/textsOfSameWave.ts';
import { changeScale, hideTarget } from '@/01_game_same_wave/03_functions_pure/stateOfSameWave.ts';
import { zonesOfTarget } from '@/01_game_same_wave/03_functions_pure/targetOfScale.ts';
import { LineOfOpposites } from '@/01_game_same_wave/05_components/LineOfOpposites.tsx';
import { useStoreOfSameWave } from '@/01_game_same_wave/06_stores/storeOfSameWave.ts';

export function ScreenToLookAtTarget({ state }: { state: StateOfSameWave }) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfSameWave((store) => store.change);
  const texts = TEXTS_OF_SAME_WAVE[language];
  const { left, right } = state.scales[state.indexOfTurn];

  function changeTheScale() {
    change((current) => changeScale(current, SCALES_OF_SAME_WAVE[language], randomNumber));
  }

  return (
    <>
      <Panel title={texts.titleOfTarget} subtitle={texts.subtitleOfTarget}>
        <LineOfOpposites
          left={left}
          right={right}
          label={fillTemplate(texts.labelOfNeedle, { left, right })}
          zones={zonesOfTarget(state.targets[state.indexOfTurn], state.widthOfZone)}
          positionOfNeedle={null}
        />
        <CardOfText title={texts.steps.giveClue.title} text={texts.steps.giveClue.text} />
      </Panel>
      <BarOfPlay>
        <Button label={texts.buttonToChangeScale} look="quiet" onPress={changeTheScale} />
        <Button label={texts.buttonToHideTarget} onPress={() => change(hideTarget)} />
      </BarOfPlay>
    </>
  );
}
