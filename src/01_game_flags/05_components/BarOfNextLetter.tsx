import './BarOfNextLetter.css';

interface PropertiesOfBarOfNextLetter {
  secondsInTotal: number;
  restartKey: string;
  label: string;
}

export function BarOfNextLetter({ secondsInTotal, restartKey, label }: PropertiesOfBarOfNextLetter) {
  return (
    <div className="bar-of-next-letter" role="progressbar" aria-label={label}>
      <div className="bar-of-next-letter__track">
        <div
          key={restartKey}
          className="bar-of-next-letter__fill"
          style={{ animationDuration: secondsInTotal + 's' }}
        />
      </div>
      <p className="bar-of-next-letter__label">{label}</p>
    </div>
  );
}
