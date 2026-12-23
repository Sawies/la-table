import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { DuoOfPlayers, StateOfSigns } from '@/01_game_signs/01_types/stateOfSigns.ts';
import type { TextsOfSigns } from '@/01_game_signs/01_types/textsOfSigns.ts';

const COUNT_OF_PLAYERS_OF_DUO = 2;

export function duosOfCards(cards: RoleCard[], texts: TextsOfSigns): DuoOfPlayers[] {
  const duos: DuoOfPlayers[] = [];
  const playersByGesture = new Map<string, number>();
  for (const [indexOfPlayer, card] of cards.entries()) {
    if (card.trueRole !== texts.roles.partner.name || card.secretWord === null) continue;
    const indexOfPartner = playersByGesture.get(card.secretWord);
    if (indexOfPartner === undefined) playersByGesture.set(card.secretWord, indexOfPlayer);
    else duos.push([indexOfPartner, indexOfPlayer]);
  }
  return duos;
}

export function makeStateOfSigns(duos: DuoOfPlayers[], orderOfPlayers: number[]): StateOfSigns {
  return {
    phase: 'talk',
    duosLeft: duos,
    playersLeft: orderOfPlayers,
    callersLeft: orderOfPlayers,
    winners: [],
    lastCall: null,
  };
}

function isSameDuo(duo: DuoOfPlayers, other: DuoOfPlayers): boolean {
  return duo.includes(other[0]) && duo.includes(other[1]);
}

function without(players: number[], playersOut: number[]): number[] {
  return players.filter((indexOfPlayer) => !playersOut.includes(indexOfPlayer));
}

export function callDuo(state: StateOfSigns, indexOfCaller: number, duo: DuoOfPlayers): StateOfSigns {
  if (state.phase !== 'talk' || !state.callersLeft.includes(indexOfCaller)) return state;
  const duosLeft = state.duosLeft.filter((duoLeft) => !isSameDuo(duoLeft, duo));
  const isRight = duosLeft.length < state.duosLeft.length;
  const lastCall = { indexOfCaller, duo, isRight };
  if (!isRight) {
    return { ...state, phase: 'answer', callersLeft: without(state.callersLeft, [indexOfCaller]), lastCall };
  }
  const newWinners = duo.includes(indexOfCaller) ? duo : [indexOfCaller];
  return {
    phase: 'answer',
    duosLeft,
    playersLeft: without(state.playersLeft, duo),
    callersLeft: without(state.callersLeft, duo),
    winners: [...state.winners, ...without(newWinners, state.winners)],
    lastCall,
  };
}

export function goOn(state: StateOfSigns): StateOfSigns {
  if (state.phase !== 'answer') return state;
  const isObvious = state.playersLeft.length <= COUNT_OF_PLAYERS_OF_DUO;
  const isFinished = state.duosLeft.length === 0 || state.callersLeft.length === 0 || isObvious;
  return { ...state, phase: isFinished ? 'finished' : 'talk' };
}
