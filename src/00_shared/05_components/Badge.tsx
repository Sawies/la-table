import './Badge.css';

interface PropertiesOfBadge {
  label: string;
}

export function Badge({ label }: PropertiesOfBadge) {
  return <span className="badge">{label}</span>;
}
