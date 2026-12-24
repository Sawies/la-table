import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNTS_OF_HIDDEN_ROLE } from '@/00_shared/02_constants/hiddenRoles.ts';
import { CARDS_OF_TABLE, PAINTINGS_OF_PHONE } from '@/01_game_detectives/02_constants/rulesOfDetectives.ts';

export const OPTIONS_OF_DETECTIVES: OptionOfGame[] = [
  { id: 'kindOfPictures', values: [PAINTINGS_OF_PHONE, CARDS_OF_TABLE], defaultValue: PAINTINGS_OF_PHONE },
  { id: 'countOfWrongWords', values: COUNTS_OF_HIDDEN_ROLE, defaultValue: 0 },
  { id: 'countOfPlayersWithoutWord', values: COUNTS_OF_HIDDEN_ROLE, defaultValue: 1 },
  { id: 'countOfLaps', values: [1, 2, 3], defaultValue: 2 },
  {
    id: 'countOfPicturesInHand',
    values: [4, 6],
    defaultValue: 4,
    onlyWhen: { id: 'kindOfPictures', value: PAINTINGS_OF_PHONE },
  },
];
