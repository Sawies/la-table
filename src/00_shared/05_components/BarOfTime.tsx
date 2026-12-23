import './BarOfTime.css';

interface PropertiesOfBarOfTime {
  secondsInTotal: number;
  restartKey: string;
  label: string;
}

export function BarOfTime({ secondsInTotal, restartKey, label }: PropertiesOfBarOfTime) {
  return (
    <div className="bar-of-time" role="progressbar" aria-label={label}>
      <div className="bar-of-time__track">
        <div key={restartKey} className="bar-of-time__fill" style={{ animationDuration: secondsInTotal + 's' }} />
      </div>
      <p className="bar-of-time__label">{label}</p>
    </div>
  );
}
