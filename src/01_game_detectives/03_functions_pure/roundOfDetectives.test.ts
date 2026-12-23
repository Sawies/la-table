import { expect, test } from 'bun:test';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/optionsOfDetectives.ts';
import { rolesInPlayOfDetectives } from '@/01_game_detectives/03_functions_pure/rolesInPlayOfDetectives.ts';
import { roundOfDetectives } from '@/01_game_detectives/03_functions_pure/roundOfDetectives.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_DETECTIVES, undefined);

test('Detectives: everyone has the word, except the chosen number of impostors', () => {
  for (const countOfImpostors of [1, 2]) {
    const { cards } = roundOfDetectives(6, 'french', { ...OPTIONS, countOfImpostors }, [], () => 0.5);
    const impostors = cards.filter((card) => card.secretWord === null);
    expect(cards.length).toBe(6);
    expect(impostors.length).toBe(countOfImpostors);
  }
});

test('Detectives: an impostor never plays first, and everyone plays two pictures', () => {
  for (const number of [0, 0.3, 0.6, 0.99]) {
    const { cards, turns } = roundOfDetectives(5, 'english', OPTIONS, [], () => number);
    expect(cards[turns[0].indexOfPlayer].secretWord).not.toBeNull();
    expect(turns.length).toBe(10);
  }
});

test('Detectives: the roles are explained with their number', () => {
  const [impostor, player] = rolesInPlayOfDetectives('english', { ...OPTIONS, countOfImpostors: 2 });
  expect(impostor.count).toBe('2');
  expect(player.count).toBeNull();
});
