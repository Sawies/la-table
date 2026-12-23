import './ButtonsOfPlayers.css';

interface ButtonOfPlayer {
  name: string;
  detail?: string;
  isHighlighted: boolean;
}

interface PropertiesOfButtonsOfPlayers {
  buttons: ButtonOfPlayer[];
  onChoose: (indexOfPlayer: number) => void;
}

export function ButtonsOfPlayers({ buttons, onChoose }: PropertiesOfButtonsOfPlayers) {
  return (
    <div className="buttons-of-players">
      {buttons.map((button, index) => (
        <button
          key={index}
          type="button"
          aria-pressed={button.isHighlighted}
          className={'buttons-of-players__button' + (button.isHighlighted ? ' is-highlighted' : '')}
          onClick={() => onChoose(index)}>
          <span className="buttons-of-players__name">{button.name}</span>
          {button.detail === undefined ? null : <span className="buttons-of-players__detail">{button.detail}</span>}
        </button>
      ))}
    </div>
  );
}
