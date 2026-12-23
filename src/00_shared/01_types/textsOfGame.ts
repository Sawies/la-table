export interface TextsOfOption {
  label: string;
  values: string[];
}

export interface TextsOfRole {
  name: string;
  knows: string;
  goal: string;
}

export interface TextsOfGame {
  name: string;
  description: string;
  goal: string;
  steps: string[];
  allowed: string[];
  forbidden: string[];
  endings: string[];
  options: Record<string, TextsOfOption>;
}

export interface TextsOfGameOfRoles extends TextsOfGame {
  roles: Record<string, TextsOfRole>;
  taskOfTurn: string;
  taskOfVote: string;
}
