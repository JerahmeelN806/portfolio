import { Activity, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, ClipboardList, MapPin, PanelsTopLeft, Users } from 'lucide-react';
import type { Project } from '../../types/portfolio';

export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.image) {
    return <img src={project.image.src} alt={project.image.alt} width={1440} height={720} loading={priority ? 'eager' : 'lazy'} decoding="async" />;
  }
  const field = project.slug === 'afield';
  return (
    <div className={`mockup mockup--${project.slug}`} role="img" aria-label={`${project.title} concept mockup of a ${field ? 'field reporting' : 'service operations'} dashboard`}>
      <div className="mockup-window" aria-hidden="true">
        <div className="mockup-top"><b><span />{project.title}</b><i /><i /><i /></div>
        <div className="mockup-body">
          <div className="mockup-sidebar">
            <span><PanelsTopLeft />Overview</span>
            <span><BriefcaseBusiness />{field ? 'Activities' : 'Work orders'}</span>
            <span><Users />{field ? 'Field teams' : 'Customers'}</span>
            <span><CalendarDays />Schedule</span>
          </div>
          <div className="mockup-content">
            <header><div><small>WORKSPACE OVERVIEW</small><strong>{field ? 'Field activity' : 'Operations dashboard'}</strong></div><span>{field ? 'New report' : 'New work order'}</span></header>
            <div className="mockup-metrics">
              {[[BriefcaseBusiness, 'Open jobs'], [Activity, 'In progress'], [ChartNoAxesCombined, 'Recent activity']].map(([Mark, label]) => {
                const Icon = Mark as typeof Activity;
                return <div key={String(label)}><Icon /><span>{String(label)}</span><i /></div>;
              })}
            </div>
            <div className="mockup-table"><b>{field ? 'Recent field reports' : 'Work orders'}</b>
              {['Site inspection', 'Equipment check', 'Follow-up visit'].map((entry, index) => (
                <div key={entry}>{field ? <MapPin /> : <ClipboardList />}<span>{entry}</span><i>{['Scheduled', 'In progress', 'Review'][index]}</i></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <span className="mockup-disclaimer">Concept mockup</span>
    </div>
  );
}
