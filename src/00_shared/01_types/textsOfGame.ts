export interface TextsOfOption {
  label: string;
  values: string[];
}

export interface TextsOfRole {
  name: string;
  knows: string;
  goal: string;
}

export interface StepOfGame {
  title: string;
  text: string;
  example?: string;
}

export interface EndingOfGame {
  when: string;
  result: string;
}

export interface TextsOfGame {
  name: string;
  description: string;
  goal: string;
  steps: StepOfGame[];
  endings: EndingOfGame[];
  options: Record<string, TextsOfOption>;
}

export interface TextsOfGameOfRoles extends TextsOfGame {
  roles: Record<string, TextsOfRole>;
  taskOfTurn: string;
  taskOfVote: string;
}
