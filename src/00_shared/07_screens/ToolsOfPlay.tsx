import { useState } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { Icon } from '@/00_shared/05_components/Icon.tsx';
import { Modal } from '@/00_shared/05_components/Modal.tsx';
import pictureOfDocument from '@/00_shared/05_components/assets/icons/document.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ClockOfTable } from '@/00_shared/07_screens/ClockOfTable.tsx';
import { ContentOfReminder } from '@/00_shared/07_screens/ContentOfReminder.tsx';
import './ToolsOfPlay.css';

type StateOfReminder = 'closed' | 'open' | 'closing';

interface PropertiesOfToolsOfPlay {
  game: Game;
}

export function ToolsOfPlay({ game }: PropertiesOfToolsOfPlay) {
  const language = useStoreOfTable((store) => store.language);
  const [reminder, setReminder] = useState<StateOfReminder>('closed');
  const texts = TEXTS_OF_TABLE[language];

  return (
    <>
      <div className="tools-of-play">
        {game.hasItsOwnClock === true ? null : <ClockOfTable />}
        <button
          type="button"
          className="tools-of-play__reminder"
          aria-label={texts.labelToOpenReminder}
          onClick={() => setReminder('open')}>
          <Icon picture={pictureOfDocument} />
        </button>
      </div>
      {reminder === 'closed' ? null : (
        <Modal
          title={texts.titleOfReminder}
          labelToClose={texts.labelToClose}
          isClosing={reminder === 'closing'}
          onClose={() => setReminder('closing')}
          onClosed={() => setReminder('closed')}>
          <ContentOfReminder game={game} onHide={() => setReminder('closing')} />
        </Modal>
      )}
    </>
  );
}
