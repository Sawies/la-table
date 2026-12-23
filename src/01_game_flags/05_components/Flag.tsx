import type { ShapeOfFlag } from '@/01_game_flags/01_types/shapeOfFlag.ts';
import './Flag.css';

interface PropertiesOfFlag {
  shapes: ShapeOfFlag[];
  view: string;
  label: string;
}

function elementOfShape(shape: ShapeOfFlag, key: number) {
  if (shape.kind === 'rectangle') {
    return <rect key={key} x={shape.x} y={shape.y} width={shape.width} height={shape.height} fill={shape.color} />;
  }
  if (shape.kind === 'circle') {
    return <circle key={key} cx={shape.x} cy={shape.y} r={shape.radius} fill={shape.color} />;
  }
  if (shape.kind === 'path') {
    const placement = `translate(${shape.x} ${shape.y}) scale(${shape.scale})`;
    return <path key={key} d={shape.path} fill={shape.color} transform={placement} />;
  }
  if (shape.kind === 'line') {
    return <path key={key} d={shape.path} fill="none" stroke={shape.color} strokeWidth={shape.width} />;
  }
  return <polygon key={key} points={shape.points} fill={shape.color} />;
}

export function Flag({ shapes, view, label }: PropertiesOfFlag) {
  return (
    <svg className="flag" viewBox={view} role="img" aria-label={label}>
      {shapes.map((shape, key) => elementOfShape(shape, key))}
    </svg>
  );
}
