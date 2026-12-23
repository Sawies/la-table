import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { Icon } from '@/00_shared/05_components/Icon.tsx';
import pictureOfClock from '@/00_shared/05_components/assets/icons/clock.svg';
import pictureOfRefresh from '@/00_shared/05_components/assets/icons/refresh.svg';
import './ClockOfTurn.css';

interface PropertiesOfClockOfTurn {
  title: string;
  clock: string;
  labelOfToggle: string;
  labelOfRestart: string;
  onToggle: () => void;
  onRestart: () => void;
}

export function ClockOfTurn({
  title,
  clock,
  labelOfToggle,
  labelOfRestart,
  onToggle,
  onRestart,
}: PropertiesOfClockOfTurn) {
  return (
    <section className="clock-of-turn">
      <p className="clock-of-turn__title">
        <Icon picture={pictureOfClock} /> {title}
      </p>
      <p className="clock-of-turn__clock">{clock}</p>
      <div className="clock-of-turn__buttons">
        <Button label={labelOfToggle} onPress={onToggle} />
        <ButtonOfIcon picture={pictureOfRefresh} label={labelOfRestart} onPress={onRestart} />
      </div>
    </section>
  );
}
