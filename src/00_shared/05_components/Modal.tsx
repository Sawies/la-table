import type { AnimationEvent, ReactNode } from 'react';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import './Modal.css';

interface PropertiesOfModal {
  title: string;
  labelToClose: string;
  isClosing: boolean;
  onClose: () => void;
  onClosed: () => void;
  children: ReactNode;
}

export function Modal({ title, labelToClose, isClosing, onClose, onClosed, children }: PropertiesOfModal) {
  function finishClosing(event: AnimationEvent<HTMLElement>): void {
    if (isClosing && event.target === event.currentTarget) onClosed();
  }

  return (
    <div className={isClosing ? 'modal modal--closing' : 'modal'}>
      <button type="button" className="modal__backdrop" aria-label={labelToClose} onClick={onClose} />
      <section
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onAnimationEnd={finishClosing}>
        <header className="modal__header">
          <h2 className="modal__title">{title}</h2>
          <div className="modal__close">
            <ButtonOfIcon picture={pictureOfClose} label={labelToClose} onPress={onClose} />
          </div>
        </header>
        <div className="modal__body">{children}</div>
      </section>
    </div>
  );
}
