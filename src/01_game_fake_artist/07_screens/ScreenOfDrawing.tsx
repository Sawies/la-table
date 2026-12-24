import { useCallback, useState } from 'react';
import type { Point } from '@/00_shared/01_types/point.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { Modal } from '@/00_shared/05_components/Modal.tsx';
import pictureOfCheck from '@/00_shared/05_components/assets/icons/check.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenVote } from '@/00_shared/07_screens/ScreenVote.tsx';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { COLORS_OF_DRAWING } from '@/01_game_fake_artist/02_constants/colorsOfDrawing.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { PaletteOfColors } from '@/01_game_fake_artist/05_components/PaletteOfColors.tsx';
import { PictureOfDrawing } from '@/01_game_fake_artist/07_screens/PictureOfDrawing.tsx';
import { SheetOfDrawing } from '@/01_game_fake_artist/07_screens/SheetOfDrawing.tsx';
import './ScreenOfDrawing.css';

type StateOfPopup = 'closed' | 'open' | 'closing';

export function ScreenOfDrawing() {
  const language = useStoreOfTable((store) => store.language);
  const round = useStoreOfTable((store) => store.round);
  const [strokes, setStrokes] = useState<StrokeOfDrawing[]>([]);
  const [color, setColor] = useState(COLORS_OF_DRAWING[0]);
  const [popup, setPopup] = useState<StateOfPopup>('closed');
  const [isFinished, setIsFinished] = useState(false);
  const texts = TEXTS_OF_FAKE_ARTIST[language];
  const textsOfTable = TEXTS_OF_TABLE[language];

  const addStroke = useCallback(
    (points: Point[]) => setStrokes((strokesBefore) => [...strokesBefore, { color, points }]),
    [color]
  );

  if (round === null) return null;

  const { theme } = round.cards[0];
  const lineOfTheme = theme === null ? null : fillTemplate(textsOfTable.labelOfTheme, { theme });

  if (isFinished) {
    return (
      <ScreenVote title={textsOfTable.titleOfVote} endings={texts.endings}>
        <PictureOfDrawing strokes={strokes} label={texts.labelOfSheet} />
      </ScreenVote>
    );
  }

  return (
    <>
      <div className="screen-of-drawing">
        <SheetOfDrawing strokes={strokes} color={color} label={texts.labelOfSheet} onStroke={addStroke} />
        <div className="screen-of-drawing__help">
          {lineOfTheme === null ? null : <p>{lineOfTheme}</p>}
          {strokes.length === 0 ? <p>{texts.steps.drawPiece.text}</p> : null}
        </div>
        <div className="screen-of-drawing__finish">
          <ButtonOfIcon
            picture={pictureOfCheck}
            look="glass"
            label={texts.titleToFinish}
            onPress={() => setPopup('open')}
          />
        </div>
        <div className="screen-of-drawing__palette">
          <PaletteOfColors
            colors={COLORS_OF_DRAWING}
            colorChosen={color}
            label={texts.labelOfPalette}
            onChoose={setColor}
          />
        </div>
      </div>
      {popup === 'closed' ? null : (
        <Modal
          title={texts.titleToFinish}
          labelToClose={texts.buttonToKeepDrawing}
          isClosing={popup === 'closing'}
          onClose={() => setPopup('closing')}
          onClosed={() => setPopup('closed')}>
          <Button label={texts.buttonToFinish} onPress={() => setIsFinished(true)} />
          <Button label={texts.buttonToKeepDrawing} look="quiet" onPress={() => setPopup('closing')} />
        </Modal>
      )}
    </>
  );
}
