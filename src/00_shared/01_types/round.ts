import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';

export interface Round {
  cards: RoleCard[];
  taskOfTurn: string;
  taskOfVote: string;
  rolesInPlay: RoleInPlay[];
  orderOfPlayers: number[];
  namesSeenAfter: string[];
}
