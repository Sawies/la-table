import type { PhaseOfTimer } from '@/00_shared/01_types/phaseOfTimer.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';

export interface Round {
  cards: RoleCard[];
  taskOfTurn: string;
  taskOfVote: string;
  rolesInPlay: RoleInPlay[];
  orderOfPlayers: number[];
  turns: TurnOfPlayer[];
  secondsOfTurn: number;
  hasZoneOfGame: boolean;
  phases: PhaseOfTimer[];
  namesSeenAfter: string[];
}
