import { Icon } from '@/00_shared/05_components/Icon.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import pictureOfPlus from '@/00_shared/05_components/assets/icons/plus.svg';
import './ChipsOfNames.css';

interface PropertiesOfChipsOfNames {
  names: string[];
  look: 'quiet' | 'danger';
  labelOfName: (name: string) => string;
  onChoose: (name: string) => void;
}

export function ChipsOfNames({ names, look, labelOfName, onChoose }: PropertiesOfChipsOfNames) {
  return (
    <div className="chips-of-names">
      {names.map((name) => (
        <button
          key={name}
          type="button"
          aria-label={labelOfName(name)}
          className={'chips-of-names__chip chips-of-names__chip--' + look}
          onClick={() => onChoose(name)}>
          <Icon picture={look === 'danger' ? pictureOfClose : pictureOfPlus} />
          <span className="chips-of-names__name">{name}</span>
        </button>
      ))}
    </div>
  );
}
