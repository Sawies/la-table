import { Painting } from '@/01_game_detectives/05_components/Painting.tsx';
import './GridOfPictures.css';

interface PictureOfGrid {
  picture: string;
  label: string;
  caption?: string;
}

interface PropertiesOfGridOfPictures {
  pictures: PictureOfGrid[];
  countOfColumns: 1 | 2 | 3;
}

export function GridOfPictures({ pictures, countOfColumns }: PropertiesOfGridOfPictures) {
  return (
    <div className={'grid-of-pictures grid-of-pictures--' + countOfColumns}>
      {pictures.map(({ picture, label, caption }, position) => (
        <figure key={position} className="grid-of-pictures__picture">
          <Painting name={picture} label={label} />
          {caption === undefined ? null : <figcaption className="grid-of-pictures__caption">{caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
