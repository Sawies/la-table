import { Button } from '@/00_shared/05_components/Button.tsx';
import { Icon } from '@/00_shared/05_components/Icon.tsx';
import pictureOfClock from '@/00_shared/05_components/assets/icons/clock.svg';
import pictureOfRefresh from '@/00_shared/05_components/assets/icons/refresh.svg';
import './ClockOfPhases.css';

interface PropertiesOfClockOfPhases {
  nameOfPhase: string;
  clock: string;
  labelOfToggle: string;
  labelOfRestart: string;
  onToggle: () => void;
  onRestart: () => void;
}

export function ClockOfPhases({
  nameOfPhase,
  clock,
  labelOfToggle,
  labelOfRestart,
  onToggle,
  onRestart,
}: PropertiesOfClockOfPhases) {
  return (
    <div className="clock-of-phases">
      <p className="clock-of-phases__phase">
        <Icon picture={pictureOfClock} /> {nameOfPhase}
      </p>
      <p className="clock-of-phases__clock">{clock}</p>
      <div className="clock-of-phases__buttons">
        <Button label={labelOfToggle} look="quiet" onPress={onToggle} />
        <Button label={labelOfRestart} look="quiet" picture={pictureOfRefresh} onPress={onRestart} />
      </div>
    </div>
  );
}
