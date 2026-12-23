import './ButtonsOfWords.css';

interface ButtonOfWord {
  word: string;
  detail: string;
  isFound: boolean;
}

interface PropertiesOfButtonsOfWords {
  buttons: ButtonOfWord[];
  onCorrect: (position: number) => void;
}

export function ButtonsOfWords({ buttons, onCorrect }: PropertiesOfButtonsOfWords) {
  return (
    <div className="buttons-of-words">
      {buttons.map((button, position) => (
        <button
          key={button.word}
          type="button"
          aria-pressed={button.isFound}
          className={'buttons-of-words__button' + (button.isFound ? ' is-found' : '')}
          onClick={() => onCorrect(position)}>
          <span className="buttons-of-words__word">{button.word}</span>
          <span className="buttons-of-words__detail">{button.detail}</span>
        </button>
      ))}
    </div>
  );
}
