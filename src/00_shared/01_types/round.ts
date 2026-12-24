import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import type { StepOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface Round {
  cards: RoleCard[];
  steps: StepOfGame[];
  rolesInPlay: RoleInPlay[];
  orderOfPlayers: number[];
  namesSeenAfter: string[];
}
