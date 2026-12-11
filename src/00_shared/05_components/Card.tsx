import type { ReactNode } from 'react';
import './Card.css';

interface PropertiesOfCard {
  title?: string;
  children: ReactNode;
}

export function Card({ title, children }: PropertiesOfCard) {
  return (
    <section className="card">
      {title === undefined ? null : <h2 className="card__title">{title}</h2>}
      {children}
    </section>
  );
}
