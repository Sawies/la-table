import { Icon } from '@/00_shared/05_components/Icon.tsx';
import './ChipsOfNames.css';

interface PropertiesOfChipsOfNames {
  names: string[];
  picture: string;
  look: 'quiet' | 'danger';
  labelOfName: (name: string) => string;
  onChoose: (name: string) => void;
}

export function ChipsOfNames({ names, picture, look, labelOfName, onChoose }: PropertiesOfChipsOfNames) {
  return (
    <div className="chips-of-names">
      {names.map((name) => (
        <button
          key={name}
          type="button"
          aria-label={labelOfName(name)}
          className={'chips-of-names__chip chips-of-names__chip--' + look}
          onClick={() => onChoose(name)}>
          <Icon picture={picture} />
          <span className="chips-of-names__name">{name}</span>
        </button>
      ))}
    </div>
  );
}
