import type { ReactNode } from 'react';
import './Card.css';

interface PropertiesOfCard {
  title: string;
  children: ReactNode;
}

export function Card({ title, children }: PropertiesOfCard) {
  return (
    <section className="card">
      <h1 className="card__title">{title}</h1>
      {children}
    </section>
  );
}
