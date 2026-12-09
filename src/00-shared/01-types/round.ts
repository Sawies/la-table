import type { PhaseOfTimer } from '@/00-shared/01-types/phaseOfTimer.ts';
import type { RoleCard } from '@/00-shared/01-types/roleCard.ts';

export interface Round {
  cards: RoleCard[];
  summary: string;
  phases: PhaseOfTimer[];
}
