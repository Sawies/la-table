import type { PhaseOfTimer } from '@/00_shared/01_types/phaseOfTimer.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';

export interface Round {
  cards: RoleCard[];
  summary: string;
  phases: PhaseOfTimer[];
  namesSeenAfter: string[];
}
