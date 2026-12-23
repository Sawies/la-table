import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { NAMES_OF_PAINTINGS } from '@/01_game_detectives/02_constants/namesOfPaintings.ts';

export function handsOfPictures(countOfHands: number, countOfPicturesInHand: number, random: () => number): string[][] {
  const pictures = shuffle(NAMES_OF_PAINTINGS, random);
  const hands: string[][] = [];
  let countOfPictures = 0;
  while (hands.length < countOfHands) {
    const hand: string[] = [];
    while (hand.length < countOfPicturesInHand) {
      hand.push(pictures[countOfPictures % pictures.length]);
      countOfPictures += 1;
    }
    hands.push(hand);
  }
  return hands;
}
