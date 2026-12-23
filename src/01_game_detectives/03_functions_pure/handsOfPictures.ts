import { pickOne } from '@/00_shared/03_functions_pure/pickOne.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import type { PictureOfDream } from '@/01_game_detectives/01_types/pictureOfDream.ts';
import CHARACTERS_OF_DREAMS from '@/01_game_detectives/02_constants/charactersOfDreams.json';
import { COMPOSITIONS_OF_DREAMS } from '@/01_game_detectives/02_constants/compositionsOfDreams.ts';
import { LANDSCAPES_OF_DREAMS } from '@/01_game_detectives/02_constants/landscapesOfDreams.ts';
import THINGS_OF_DREAMS from '@/01_game_detectives/02_constants/thingsOfDreams.json';

function pictureOfDream(
  character: string,
  firstThing: string,
  secondThing: string,
  random: () => number
): PictureOfDream {
  const composition = pickOne(COMPOSITIONS_OF_DREAMS, random);
  return {
    landscape: pickOne(LANDSCAPES_OF_DREAMS, random),
    emojis: [
      { emoji: character, ...composition.character },
      { emoji: firstThing, ...composition.firstThing },
      { emoji: secondThing, ...composition.secondThing },
    ],
  };
}

export function handsOfPictures(
  countOfHands: number,
  countOfPicturesInHand: number,
  random: () => number
): PictureOfDream[][] {
  const characters = shuffle(CHARACTERS_OF_DREAMS, random);
  const things = shuffle(THINGS_OF_DREAMS, random);
  const hands: PictureOfDream[][] = [];
  let countOfPictures = 0;
  while (hands.length < countOfHands) {
    const hand: PictureOfDream[] = [];
    while (hand.length < countOfPicturesInHand) {
      const character = characters[countOfPictures % characters.length];
      const firstThing = things[(2 * countOfPictures) % things.length];
      const secondThing = things[(2 * countOfPictures + 1) % things.length];
      hand.push(pictureOfDream(character, firstThing, secondThing, random));
      countOfPictures += 1;
    }
    hands.push(hand);
  }
  return hands;
}
