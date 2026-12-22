import type { ReactNode } from 'react';
export type SectionHeadProps = {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
};
export function SectionHead({ eyebrow, title, sub }: SectionHeadProps) {
  return (
    <header className="section__head">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section__title">{title}</h2>
      {sub ? <p className="section__sub">{sub}</p> : null}
    </header>
  );
}
