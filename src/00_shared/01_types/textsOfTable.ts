import type { NameOfBackground } from '@/00_shared/01_types/nameOfBackground.ts';

export interface TextsOfTable {
  nameOfLanguage: string;
  nameOfApp: string;
  nameOfPlayerByDefault: string;
  nameOfPanelGames: string;
  nameOfPanelTable: string;
  titleOfSettings: string;
  labelToOpenSettings: string;
  labelToCloseSettings: string;
  labelOfRules: string;
  labelOfOptions: string;
  labelOfLanguage: string;
  labelOfBackground: string;
  namesOfBackgrounds: Record<NameOfBackground, string>;
  labelOfPlayers: string;
  buttonToAddPlayer: string;
  labelToRemovePlayer: string;
  buttonToStartRound: string;
  labelOfMissingPlayers: string;
  titleOfPass: string;
  labelOfTurn: string;
  hintOfPass: string;
  labelToLeaveRound: string;
  buttonToSeeRole: string;
  buttonToHideAndPass: string;
  labelOfTheme: string;
  labelBeforeRole: string;
  titleOfEnd: string;
  labelOfOrder: string;
  labelOfEndOfGame: string;
  buttonToStartTimer: string;
  buttonToPauseTimer: string;
  buttonToResumeTimer: string;
  labelOfFinishedTimer: string;
  buttonToRestartTimer: string;
  buttonToStartNewRound: string;
}
