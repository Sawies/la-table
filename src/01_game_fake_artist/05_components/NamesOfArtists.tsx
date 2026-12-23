import type { CSSProperties } from 'react';
import './NamesOfArtists.css';

interface ArtistOfSheet {
  name: string;
  hue: number;
}

interface PropertiesOfNamesOfArtists {
  artists: ArtistOfSheet[];
}

function styleOfHue(hue: number): CSSProperties {
  return { '--hue-of-player': hue } as CSSProperties;
}

export function NamesOfArtists({ artists }: PropertiesOfNamesOfArtists) {
  return (
    <ul className="names-of-artists">
      {artists.map((artist) => (
        <li key={artist.name} className="names-of-artists__artist" style={styleOfHue(artist.hue)}>
          {artist.name}
        </li>
      ))}
    </ul>
  );
}
