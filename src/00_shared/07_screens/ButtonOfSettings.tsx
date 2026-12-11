import { useState } from 'react';
import { EMOJIS_OF_BACKGROUNDS, NAMES_OF_BACKGROUNDS } from '@/00_shared/02_constants/backgrounds.ts';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { GridOfChoices } from '@/00_shared/05_components/GridOfChoices.tsx';
import { Modal } from '@/00_shared/05_components/Modal.tsx';
import { TabsOfChoices } from '@/00_shared/05_components/TabsOfChoices.tsx';
import pictureOfGear from '@/00_shared/05_components/assets/icons/gear_filled.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ButtonOfSettings.css';

function namesOfLanguages(): string[] {
  const names: string[] = [];
  for (const language of LANGUAGES) {
    names.push(TEXTS_OF_TABLE[language].nameOfLanguage);
  }
  return names;
}

export function ButtonOfSettings() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const language = useStoreOfTable((store) => store.language);
  const background = useStoreOfTable((store) => store.background);
  const chooseLanguage = useStoreOfTable((store) => store.chooseLanguage);
  const chooseBackground = useStoreOfTable((store) => store.chooseBackground);
  const texts = TEXTS_OF_TABLE[language];

  const choicesOfBackgrounds = [];
  for (const nameOfBackground of NAMES_OF_BACKGROUNDS) {
    choicesOfBackgrounds.push({
      emoji: EMOJIS_OF_BACKGROUNDS[nameOfBackground],
      label: texts.namesOfBackgrounds[nameOfBackground],
    });
  }

  function closeSettings(): void {
    setIsOpen(false);
    setIsClosing(false);
  }

  return (
    <>
      <div className="button-of-settings">
        <ButtonOfIcon
          picture={pictureOfGear}
          label={texts.labelToOpenSettings}
          look="glass"
          onPress={() => setIsOpen(true)}
        />
      </div>
      {isOpen ? (
        <Modal
          title={texts.titleOfSettings}
          labelToClose={texts.labelToCloseSettings}
          isClosing={isClosing}
          onClose={() => setIsClosing(true)}
          onClosed={closeSettings}>
          <Card title={texts.labelOfLanguage}>
            <TabsOfChoices
              label={texts.labelOfLanguage}
              choices={namesOfLanguages()}
              indexOfChoice={LANGUAGES.indexOf(language)}
              onChoose={(indexOfLanguage) => chooseLanguage(LANGUAGES[indexOfLanguage])}
            />
          </Card>
          <Card title={texts.labelOfBackground}>
            <GridOfChoices
              label={texts.labelOfBackground}
              choices={choicesOfBackgrounds}
              indexOfChoice={NAMES_OF_BACKGROUNDS.indexOf(background)}
              onChoose={(indexOfBackground) => chooseBackground(NAMES_OF_BACKGROUNDS[indexOfBackground])}
            />
          </Card>
        </Modal>
      ) : null}
    </>
  );
}
