import { useEffect } from 'react';
import type { Point } from '@/00_shared/01_types/point.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { keepPageStillUnder } from '@/00_shared/04_functions_external/keepPageStill.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { hasStrokeOfTurn, hueOfPlayer } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';
import { NamesOfArtists } from '@/01_game_fake_artist/05_components/NamesOfArtists.tsx';
import { SheetOfDrawing } from '@/01_game_fake_artist/05_components/SheetOfDrawing.tsx';
import { useStoreOfDrawing } from '@/01_game_fake_artist/06_stores/storeOfDrawing.ts';
import './ZoneOfDrawing.css';

function linesOfStrokes(strokes: StrokeOfDrawing[], countOfPlayers: number) {
  const lines = [];
  for (const stroke of strokes) {
    lines.push({ path: stroke.path, hue: hueOfPlayer(stroke.indexOfPlayer, countOfPlayers) });
  }
  return lines;
}

function artistsOfNames(names: string[]) {
  const artists = [];
  for (const [index, name] of names.entries()) {
    artists.push({ name, hue: hueOfPlayer(index, names.length) });
  }
  return artists;
}

export function ZoneOfDrawing() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const indexOfTurn = useStoreOfTable((store) => store.indexOfTurn);
  const strokes = useStoreOfDrawing((store) => store.strokes);
  const start = useStoreOfDrawing((store) => store.start);
  const extend = useStoreOfDrawing((store) => store.extend);
  const erase = useStoreOfDrawing((store) => store.erase);
  const clear = useStoreOfDrawing((store) => store.clear);
  const texts = TEXTS_OF_FAKE_ARTIST[language];

  useEffect(() => {
    clear();
  }, [round, clear]);

  if (round === null) return null;
  const turn = round.turns.at(indexOfTurn) ?? null;
  const isStrokeDone = hasStrokeOfTurn(strokes, indexOfTurn);
  const names = namesOfPlayersFilledIn(namesOfPlayers, TEXTS_OF_TABLE[language].nameOfPlayerByDefault);

  function startStrokeOfTurn(point: Point) {
    if (turn !== null) start(indexOfTurn, turn.indexOfPlayer, point);
  }

  return (
    <>
      <SheetOfDrawing
        lines={linesOfStrokes(strokes, names.length)}
        label={texts.labelOfSheet}
        isLocked={turn === null || isStrokeDone}
        onMount={keepPageStillUnder}
        onStart={startStrokeOfTurn}
        onMove={extend}
      />
      {turn === null ? null : (
        <div className="zone-of-drawing__help">
          {isStrokeDone ? (
            <Button label={texts.buttonToEraseStroke} look="quiet" onPress={() => erase(indexOfTurn)} />
          ) : (
            <p>{fillTemplate(texts.hintOfDrawing, { theme: round.cards[0].theme ?? '' })}</p>
          )}
        </div>
      )}
      <NamesOfArtists artists={artistsOfNames(names)} />
    </>
  );
}
