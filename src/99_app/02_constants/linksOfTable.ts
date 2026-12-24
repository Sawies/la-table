import type { LinkOfTable } from '@/00_shared/01_types/linkOfTable.ts';
import {
  ADDRESSES_OF_CITRON_RAPIDE,
  ADDRESSES_OF_ETHNO_GUESSR,
  ADDRESSES_OF_MAKE_IT_MEME,
  ADDRESSES_OF_WORLD_GUESSR,
} from '@/99_app/00_meta/addressesOfLinks.ts';
import english from '@/99_app/02_constants/links/english.json';
import french from '@/99_app/02_constants/links/french.json';

export const LINKS_OF_TABLE: LinkOfTable[] = [
  {
    emoji: '🌍',
    addresses: ADDRESSES_OF_WORLD_GUESSR,
    texts: { english: english.worldGuessr, french: french.worldGuessr },
  },
  {
    emoji: '🧑‍🤝‍🧑',
    addresses: ADDRESSES_OF_ETHNO_GUESSR,
    texts: { english: english.ethnoGuessr, french: french.ethnoGuessr },
  },
  {
    emoji: '😂',
    addresses: ADDRESSES_OF_MAKE_IT_MEME,
    texts: { english: english.makeItMeme, french: french.makeItMeme },
  },
  {
    emoji: '🍋',
    addresses: ADDRESSES_OF_CITRON_RAPIDE,
    texts: { english: english.citronRapide, french: french.citronRapide },
  },
];
