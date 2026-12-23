import { Painting } from '@/01_game_detectives/05_components/Painting.tsx';
import './HandOfPictures.css';

interface PictureOfHand {
  picture: string;
  label: string;
}

interface PropertiesOfHandOfPictures {
  pictures: PictureOfHand[];
  positionChosen: number | null;
  onChoose: (positionInHand: number) => void;
}

export function HandOfPictures({ pictures, positionChosen, onChoose }: PropertiesOfHandOfPictures) {
  return (
    <div className={'hand-of-pictures' + (positionChosen === null ? '' : ' hand-of-pictures--with-choice')}>
      {pictures.map(({ picture, label }, position) => (
        <button
          key={position}
          type="button"
          aria-pressed={position === positionChosen}
          className={'hand-of-pictures__picture' + (position === positionChosen ? ' is-chosen' : '')}
          onClick={() => onChoose(position)}>
          <Painting name={picture} label={label} />
        </button>
      ))}
    </div>
  );
}
