import type { PictureOfDream } from '@/01_game_detectives/01_types/pictureOfDream.ts';
import { DrawingOfDream } from '@/01_game_detectives/05_components/DrawingOfDream.tsx';
import './HandOfPictures.css';

interface PictureOfHand {
  picture: PictureOfDream;
  label: string;
}

interface PropertiesOfHandOfPictures {
  pictures: PictureOfHand[];
  positionChosen: number | null;
  onChoose: (positionInHand: number) => void;
}

export function HandOfPictures({ pictures, positionChosen, onChoose }: PropertiesOfHandOfPictures) {
  return (
    <div className="hand-of-pictures">
      {pictures.map(({ picture, label }, position) => (
        <button
          key={position}
          type="button"
          aria-pressed={position === positionChosen}
          className={'hand-of-pictures__picture' + (position === positionChosen ? ' is-chosen' : '')}
          onClick={() => onChoose(position)}>
          <DrawingOfDream picture={picture} label={label} />
        </button>
      ))}
    </div>
  );
}
