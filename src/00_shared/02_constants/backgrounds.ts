import type { NameOfBackground } from '@/00_shared/01_types/nameOfBackground.ts';

export const NAMES_OF_BACKGROUNDS: NameOfBackground[] = [
  'particles',
  'worms',
  'rain',
  'water',
  'space',
  'leaves',
  'swell',
  'none',
];
export const DEFAULT_NAME_OF_BACKGROUND: NameOfBackground = 'particles';

export const EMOJIS_OF_BACKGROUNDS: Record<NameOfBackground, string> = {
  particles: '✨',
  worms: '🐛',
  rain: '⛈️',
  water: '🐟',
  space: '🪐',
  leaves: '🍃',
  swell: '🌊',
  none: '⚫',
};
