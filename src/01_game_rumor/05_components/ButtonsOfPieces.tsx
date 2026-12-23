import './ButtonsOfPieces.css';

interface PropertiesOfButtonsOfPieces {
  pieces: string[];
  pieceChosen: string | null;
  onChoose: (piece: string) => void;
}

export function ButtonsOfPieces({ pieces, pieceChosen, onChoose }: PropertiesOfButtonsOfPieces) {
  return (
    <div className="buttons-of-pieces">
      {pieces.map((piece) => (
        <button
          key={piece}
          type="button"
          aria-pressed={piece === pieceChosen}
          className={'buttons-of-pieces__button' + (piece === pieceChosen ? ' is-chosen' : '')}
          onClick={() => onChoose(piece)}>
          {piece}
        </button>
      ))}
    </div>
  );
}
