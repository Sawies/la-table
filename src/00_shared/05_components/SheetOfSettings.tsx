import type { ReactNode } from 'react';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import './SheetOfSettings.css';

interface PropertiesOfSheetOfSettings {
  title: string;
  labelToClose: string;
  onClose: () => void;
  children: ReactNode;
}

export function SheetOfSettings({ title, labelToClose, onClose, children }: PropertiesOfSheetOfSettings) {
  return (
    <div className="sheet-of-settings">
      <button type="button" className="sheet-of-settings__backdrop" aria-label={labelToClose} onClick={onClose} />
      <section className="sheet-of-settings__sheet" role="dialog" aria-modal="true" aria-label={title}>
        <header className="sheet-of-settings__header">
          <h2 className="sheet-of-settings__title">{title}</h2>
          <ButtonOfIcon picture={pictureOfClose} label={labelToClose} onPress={onClose} />
        </header>
        {children}
      </section>
    </div>
  );
}
