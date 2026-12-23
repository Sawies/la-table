import { ADDRESSES_OF_PAINTINGS } from '@/01_game_detectives/05_components/addressesOfPaintings.ts';
import './Painting.css';

interface PropertiesOfPainting {
  name: string;
  label: string;
}

export function Painting({ name, label }: PropertiesOfPainting) {
  return <img className="painting" src={ADDRESSES_OF_PAINTINGS[name]} alt={label} draggable={false} />;
}
