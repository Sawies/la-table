import './ButtonsOfPlayers.css';

interface ButtonOfPlayer {
  name: string;
  detail?: string;
  isHighlighted: boolean;
}

interface PropertiesOfButtonsOfPlayers {
  buttons: ButtonOfPlayer[];
  isDisabled?: boolean;
  onChoose: (indexOfPlayer: number) => void;
}

export function ButtonsOfPlayers({ buttons, isDisabled = false, onChoose }: PropertiesOfButtonsOfPlayers) {
  return (
    <div className="buttons-of-players">
      {buttons.map((button, index) => (
        <button
          key={index}
          type="button"
          disabled={isDisabled}
          className={'buttons-of-players__button' + (button.isHighlighted ? ' is-highlighted' : '')}
          onClick={() => onChoose(index)}>
          <span className="buttons-of-players__name">{button.name}</span>
          {button.detail === undefined ? null : <span className="buttons-of-players__detail">{button.detail}</span>}
        </button>
      ))}
    </div>
  );
}
