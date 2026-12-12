import type { ReactNode } from 'react';
import { StaggerReveal, TextReveal } from '../animations/Reveal';
import { developmentJourney } from '../../data/studio';

export function IndexLabel({ children }: { children: ReactNode }) {
  return <p className="studio-index">{children}</p>;
}

export function PageIntro({ label, lines, description, children }: {
  label: string; lines: string[]; description: string; children?: ReactNode;
}) {
  return <header className="studio-page-intro">
    <IndexLabel>{label}</IndexLabel>
    <TextReveal lines={lines} accent={lines.length - 1} />
    <p className="studio-lead">{description}</p>
    {children}
  </header>;
}

export function JourneyRows() {
  return <StaggerReveal className="studio-journey">
    {developmentJourney.map((item) => <div className="studio-journey-row" key={item.title}>
      <div><h3>{item.title}</h3><p>{item.description}</p></div>
      <span>{item.label}</span>
    </div>)}
  </StaggerReveal>;
}
