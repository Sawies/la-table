import type { StepOfGame, TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfWink = 'sandman' | 'player';

export type NameOfStepOfWink =
  'lookAtCard' | 'lookInTheEyes' | 'wink' | 'fallAsleep' | 'accuse' | 'seeAnswer' | 'accuseTogether';

export interface TextsOfWink extends TextsOfGameOfRoles {
  steps: Record<NameOfStepOfWink, StepOfGame>;
  roles: Record<IdOfRoleOfWink, TextsOfRole>;
  labelOfPower: string;
  powerOfSandman: string;
  powerOfPlayer: string;
  missionOfSandman: string;
  missionOfPlayer: string;
  titleOfTalk: string;
  labelOfAwake: string;
  labelOfWhoSleeps: string;
  buttonToFallAsleep: string;
  buttonToAccuse: string;
  titleOfAccuser: string;
  titleOfAccusers: string;
  lineOfAccuser: string;
  lineOfAccusers: string;
  titleOfSuspect: string;
  lineOfSuspect: string;
  buttonToChooseSuspect: string;
  buttonToGoBack: string;
  buttonToCheck: string;
  titleWhenRight: string;
  titleWhenWrong: string;
  labelOfAnswer: string;
  lineWhenRight: string;
  lineWhenWrong: string;
  buttonToGoOn: string;
  titleWhenPlayersWin: string;
  titleWhenSandmenWin: string;
  labelOfWinners: string;
}
