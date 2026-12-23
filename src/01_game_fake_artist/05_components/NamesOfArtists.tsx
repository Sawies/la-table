import './NamesOfArtists.css';

interface ArtistOfSheet {
  name: string;
  color: string;
}

interface PropertiesOfNamesOfArtists {
  artists: ArtistOfSheet[];
}

export function NamesOfArtists({ artists }: PropertiesOfNamesOfArtists) {
  return (
    <ul className="names-of-artists">
      {artists.map((artist) => (
        <li key={artist.name} className="names-of-artists__artist">
          <span className="names-of-artists__color" style={{ background: artist.color }} />
          {artist.name}
        </li>
      ))}
    </ul>
  );
}
