import type { ReactNode } from 'react';
import { Icon } from '@/00_shared/05_components/Icon.tsx';
import pictureOfChevron from '@/00_shared/05_components/assets/icons/chevron_down.svg';
import './BlockFoldable.css';

interface PropertiesOfBlockFoldable {
  title: string;
  isOpenAtStart?: boolean;
  children: ReactNode;
}

export function BlockFoldable({ title, isOpenAtStart = false, children }: PropertiesOfBlockFoldable) {
  return (
    <details className="block-foldable" open={isOpenAtStart}>
      <summary className="block-foldable__title">
        <span>{title}</span>
        <span className="block-foldable__chevron">
          <Icon picture={pictureOfChevron} />
        </span>
      </summary>
      <div className="block-foldable__content">{children}</div>
    </details>
  );
}
