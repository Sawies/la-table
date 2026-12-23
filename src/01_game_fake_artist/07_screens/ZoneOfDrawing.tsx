import { useCallback, useEffect, useState } from 'react';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { Point } from '@/00_shared/01_types/point.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import type { TextsOfFakeArtist } from '@/01_game_fake_artist/01_types/textsOfFakeArtist.ts';
import { COLORS_OF_ARTISTS } from '@/01_game_fake_artist/02_constants/colorsOfArtists.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import {
  colorOfArtist,
  countOfStrokesLeft,
  countOfStrokesOfTurn,
} from '@/01_game_fake_artist/03_functions_pure/drawing.ts';
import { NamesOfArtists } from '@/01_game_fake_artist/05_components/NamesOfArtists.tsx';
import { PaletteOfColors } from '@/01_game_fake_artist/05_components/PaletteOfColors.tsx';
import { ToolsOfDrawing } from '@/01_game_fake_artist/05_components/ToolsOfDrawing.tsx';
import { useStoreOfDrawing } from '@/01_game_fake_artist/06_stores/storeOfDrawing.ts';
import { SheetOfDrawing } from '@/01_game_fake_artist/07_screens/SheetOfDrawing.tsx';
import './ZoneOfDrawing.css';

interface PropertiesOfZoneOfDrawing {
  options: ValuesOfOptions;
}

function artistsOfNames(names: string[]) {
  const artists = [];
  for (const [index, name] of names.entries()) {
    artists.push({ name, color: colorOfArtist(index) });
  }
  return artists;
}

function lineOfHelp(texts: TextsOfFakeArtist, theme: string, strokesLeft: number): string {
  if (strokesLeft === Infinity) return fillTemplate(texts.lineOfTheme, { theme });
  return fillTemplate(texts.lineOfThemeAndStrokes, { theme, count: strokesLeft });
}

export function ZoneOfDrawing({ options }: PropertiesOfZoneOfDrawing) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const indexOfTurn = useStoreOfTable((store) => store.indexOfTurn);
  const strokes = useStoreOfDrawing((store) => store.strokes);
  const add = useStoreOfDrawing((store) => store.add);
  const undo = useStoreOfDrawing((store) => store.undo);
  const eraseTurn = useStoreOfDrawing((store) => store.eraseTurn);
  const clear = useStoreOfDrawing((store) => store.clear);
  const texts = TEXTS_OF_FAKE_ARTIST[language];
  const [colorChosen, setColorChosen] = useState<string | null>(null);
  const areColorsFree = options.areColorsFree === 1;
  const indexOfPlayer = round?.turns.at(indexOfTurn)?.indexOfPlayer ?? null;
  const colorOfPlayer = colorOfArtist(indexOfPlayer ?? 0);
  const color = areColorsFree ? (colorChosen ?? colorOfPlayer) : colorOfPlayer;

  useEffect(() => {
    clear();
  }, [clear]);

  const addStroke = useCallback(
    (points: Point[]) => {
      add({ indexOfTurn, color, points });
    },
    [add, indexOfTurn, color]
  );

  if (round === null) return null;

  if (indexOfPlayer === null) {
    const names = namesOfPlayersFilledIn(namesOfPlayers, TEXTS_OF_TABLE[language].nameOfPlayerByDefault);
    return (
      <div className="zone-of-drawing">
        <SheetOfDrawing strokes={strokes} label={texts.labelOfSheet} colorOfPen={null} onStroke={addStroke} />
        {areColorsFree ? null : <NamesOfArtists artists={artistsOfNames(names)} />}
      </div>
    );
  }

  const strokesLeft = countOfStrokesLeft(strokes, indexOfTurn, options.countOfStrokes);

  return (
    <div className="zone-of-drawing zone-of-drawing--playing">
      <p className="zone-of-drawing__help">{lineOfHelp(texts, round.cards[0].theme ?? '', strokesLeft)}</p>
      <div className="zone-of-drawing__place">
        <SheetOfDrawing
          strokes={strokes}
          label={texts.labelOfSheet}
          colorOfPen={strokesLeft === 0 ? null : color}
          onStroke={addStroke}
        />
      </div>
      {areColorsFree ? (
        <PaletteOfColors
          colors={COLORS_OF_ARTISTS}
          colorChosen={color}
          label={texts.labelOfPalette}
          onChoose={setColorChosen}
        />
      ) : null}
      <ToolsOfDrawing
        color={color}
        labelOfColor={texts.labelOfColor}
        labelToUndo={texts.buttonToUndoStroke}
        labelToErase={texts.buttonToEraseTurn}
        isDisabled={countOfStrokesOfTurn(strokes, indexOfTurn) === 0}
        onUndo={() => undo(indexOfTurn)}
        onErase={() => eraseTurn(indexOfTurn)}
      />
    </div>
  );
}
