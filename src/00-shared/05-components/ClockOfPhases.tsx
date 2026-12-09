import { Button } from '@/00-shared/05-components/Button.tsx';
import { Icon } from '@/00-shared/05-components/Icon.tsx';
import pictureOfClock from '@/00-shared/05-components/assets/icons/clock.svg';
import pictureOfRefresh from '@/00-shared/05-components/assets/icons/refresh.svg';
import './ClockOfPhases.css';

interface PropertiesOfClockOfPhases {
  nameOfPhase: string;
  clock: string;
  labelOfToggle: string;
  onToggle: () => void;
  onRestart: () => void;
}

export function ClockOfPhases({ nameOfPhase, clock, labelOfToggle, onToggle, onRestart }: PropertiesOfClockOfPhases) {
  return (
    <div className="clock-of-phases">
      <p className="clock-of-phases__phase">
        <Icon picture={pictureOfClock} /> {nameOfPhase}
      </p>
      <p className="clock-of-phases__clock">{clock}</p>
      <div className="clock-of-phases__buttons">
        <Button label={labelOfToggle} look="quiet" onPress={onToggle} />
        <Button label="Réinitialiser" look="quiet" picture={pictureOfRefresh} onPress={onRestart} />
      </div>
    </div>
  );
}
