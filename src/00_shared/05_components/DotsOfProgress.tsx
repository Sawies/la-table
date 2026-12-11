import './DotsOfProgress.css';

interface PropertiesOfDotsOfProgress {
  count: number;
  indexOfCurrent: number;
  label: string;
}

function stateOfDot(index: number, indexOfCurrent: number): string {
  if (index < indexOfCurrent) return 'done';
  if (index === indexOfCurrent) return 'current';
  return 'waiting';
}

export function DotsOfProgress({ count, indexOfCurrent, label }: PropertiesOfDotsOfProgress) {
  const dots = [];
  for (let index = 0; index < count; index++) {
    const className = 'dots-of-progress__dot dots-of-progress__dot--' + stateOfDot(index, indexOfCurrent);
    dots.push(<span key={index} className={className} />);
  }

  return (
    <div className="dots-of-progress" role="img" aria-label={label}>
      {dots}
    </div>
  );
}
