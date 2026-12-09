import './Icon.css';

interface PropertiesOfIcon {
  picture: string;
}

export function Icon({ picture }: PropertiesOfIcon) {
  return <span className="icon" style={{ maskImage: `url("${picture}")` }} aria-hidden="true" />;
}
