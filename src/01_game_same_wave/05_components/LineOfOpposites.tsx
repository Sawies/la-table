import type { ZoneOfTarget } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import { LENGTH_OF_SCALE } from '@/01_game_same_wave/02_constants/rulesOfSameWave.ts';
import './LineOfOpposites.css';

interface PropertiesOfLineOfOpposites {
  left: string;
  right: string;
  label: string;
  zones: ZoneOfTarget[];
  positionOfNeedle: number | null;
  onMove?: (positionOfNeedle: number) => void;
}

export function LineOfOpposites({ left, right, label, zones, positionOfNeedle, onMove }: PropertiesOfLineOfOpposites) {
  return (
    <div className="line-of-opposites">
      <div className="line-of-opposites__track">
        <div className="line-of-opposites__places">
          {zones.map((zone) => (
            <span
              key={zone.points}
              className={'line-of-opposites__zone line-of-opposites__zone--' + zone.points}
              style={{ left: zone.from + '%', width: zone.to - zone.from + '%' }}>
              {zone.points}
            </span>
          ))}
          {positionOfNeedle === null ? null : (
            <span className="line-of-opposites__needle" style={{ left: positionOfNeedle + '%' }} />
          )}
        </div>
        {onMove === undefined ? null : (
          <input
            className="line-of-opposites__finger"
            type="range"
            min={0}
            max={LENGTH_OF_SCALE}
            value={positionOfNeedle ?? 0}
            aria-label={label}
            onChange={(event) => onMove(Number(event.target.value))}
          />
        )}
      </div>
      <div className="line-of-opposites__names">
        <p className="line-of-opposites__name">{left}</p>
        <p className="line-of-opposites__name line-of-opposites__name--right">{right}</p>
      </div>
    </div>
  );
}
