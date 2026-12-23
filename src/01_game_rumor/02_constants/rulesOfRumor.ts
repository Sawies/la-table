import type { KindOfPiece } from '@/01_game_rumor/01_types/kindOfPiece.ts';

export const MINIMUM_COUNT_OF_PLAYERS_OF_RUMOR = 3;
export const KINDS_ALWAYS_IN_RUMOR: KindOfPiece[] = ['place', 'action'];
export const KINDS_AT_RANDOM: KindOfPiece[] = ['outfit', 'shout', 'reason', 'proof', 'result', 'excuse'];
export const KINDS_IN_ORDER: KindOfPiece[] = [...KINDS_ALWAYS_IN_RUMOR, ...KINDS_AT_RANDOM];
