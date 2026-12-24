import { namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfOutOfTime } from '@/01_game_out_of_time/01_types/stateOfOutOfTime.ts';
import { TEXTS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/textsOfOutOfTime.ts';
import { keepTeams, shuffleTeams } from '@/01_game_out_of_time/03_functions_pure/stateOfOutOfTime.ts';
import { useStoreOfOutOfTime } from '@/01_game_out_of_time/06_stores/storeOfOutOfTime.ts';

interface PropertiesOfScreenToMakeTeams {
  state: StateOfOutOfTime;
  names: string[];
}

export function ScreenToMakeTeams({ state, names }: PropertiesOfScreenToMakeTeams) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfOutOfTime((store) => store.change);
  const texts = TEXTS_OF_OUT_OF_TIME[language];

  return (
    <>
      <Panel title={texts.titleOfTeams}>
        {state.teams.map((team, indexOfTeam) => (
          <CardOfText key={indexOfTeam} title={texts.namesOfTeams[indexOfTeam]} text={namesJoined(team, names)} />
        ))}
        <CardOfText title={texts.steps.makeTeams.title} text={texts.steps.makeTeams.text} />
      </Panel>
      <BarOfPlay>
        <Button
          label={texts.buttonToShuffleTeams}
          look="quiet"
          onPress={() => change((current) => shuffleTeams(current, randomNumber))}
        />
        <Button label={texts.buttonToKeepTeams} onPress={() => change(keepTeams)} />
      </BarOfPlay>
    </>
  );
}
