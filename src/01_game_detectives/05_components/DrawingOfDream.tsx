import type { PictureOfDream } from '@/01_game_detectives/01_types/pictureOfDream.ts';
import './DrawingOfDream.css';

interface PropertiesOfDrawingOfDream {
  picture: PictureOfDream;
  label: string;
}

export function DrawingOfDream({ picture, label }: PropertiesOfDrawingOfDream) {
  const { landscape, emojis } = picture;

  return (
    <svg className="drawing-of-dream" viewBox="0 0 100 100" role="img" aria-label={label}>
      <rect width="100" height="100" fill={landscape.sky} />
      <circle cx="50" cy="60" r="40" fill={landscape.light} opacity="0.45" />
      <ellipse cx="50" cy="102" rx="82" ry="32" fill={landscape.ground} />
      {emojis.map(({ emoji, left, top, size, angle }) => (
        <text
          key={emoji}
          x="0"
          y="0"
          fontSize={size}
          textAnchor="middle"
          dominantBaseline="central"
          transform={`translate(${left} ${top}) rotate(${angle})`}>
          {emoji}
        </text>
      ))}
    </svg>
  );
}
