import { Icon } from '@/00_shared/05_components/Icon.tsx';
import pictureOfCheck from '@/00_shared/05_components/assets/icons/check.svg';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import pictureOfPlus from '@/00_shared/05_components/assets/icons/plus.svg';
import './ChipsOfNames.css';

type LookOfChip = 'quiet' | 'chosen' | 'danger';

const PICTURES_OF_CHIPS: Record<LookOfChip, string> = {
  quiet: pictureOfPlus,
  chosen: pictureOfCheck,
  danger: pictureOfClose,
};

export interface ChipOfName {
  name: string;
  label: string;
  look: LookOfChip;
}

interface PropertiesOfChipsOfNames {
  chips: ChipOfName[];
  onChoose: (name: string) => void;
}

export function ChipsOfNames({ chips, onChoose }: PropertiesOfChipsOfNames) {
  return (
    <div className="chips-of-names">
      {chips.map(({ name, label, look }) => (
        <button
          key={name}
          type="button"
          aria-label={label}
          className={'chips-of-names__chip chips-of-names__chip--' + look}
          onClick={() => onChoose(name)}>
          <Icon picture={PICTURES_OF_CHIPS[look]} />
          <span className="chips-of-names__name">{name}</span>
        </button>
      ))}
    </div>
  );
}
