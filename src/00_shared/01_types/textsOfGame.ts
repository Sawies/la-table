export interface TextsOfOption {
  label: string;
  values: string[];
}

export interface TextsOfRole {
  name: string;
  description: string;
}

export interface TextsOfGame {
  name: string;
  description: string;
  goal: string;
  steps: string[];
  endings: string[];
  options: Record<string, TextsOfOption>;
}

export interface TextsOfGameOfRoles extends TextsOfGame {
  roles: Record<string, TextsOfRole>;
  taskOfTurn: string;
  taskOfVote: string;
  reminderOfRoles: string;
}
