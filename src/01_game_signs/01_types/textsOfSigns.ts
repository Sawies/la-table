import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfSigns = 'partner' | 'decoy' | 'withoutGesture';

export interface TextsOfSigns extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfSigns, TextsOfRole>;
  labelOfGesture: string;
  withoutGesture: string;
  missionOfPartner: string;
  missionOfDecoy: string;
  missionWithoutGesture: string;
  titleOfTalk: string;
  labelOfDuosLeft: string;
  buttonToCall: string;
  titleOfCaller: string;
  lineOfCaller: string;
  titleOfDuo: string;
  lineOfDuo: string;
  buttonToGoBack: string;
  buttonToCheck: string;
  titleWhenFound: string;
  titleWhenUnmasked: string;
  titleWhenWrong: string;
  labelOfAnswer: string;
  lineWhenFound: string;
  lineWhenUnmasked: string;
  lineWhenWrong: string;
  buttonToGoOn: string;
  titleOfEnd: string;
  labelOfWinners: string;
  labelWithoutWinner: string;
}
