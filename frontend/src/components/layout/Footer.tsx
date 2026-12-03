import { useAnimation } from '../animations/preferences';
import { sections } from './Navigation';
import { profile } from '../../data/profile';

export function Footer() {
  const { paused, toggle } = useAnimation();
  return <footer className="site-footer"><div className="container-width footer-editorial"><div className="footer-brand"><span>Websy.</span><small>Digital work by {profile.name}</small></div><nav aria-label="Footer navigation">{sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><div className="footer-meta"><span>© {new Date().getFullYear()} Websy</span><button type="button" onClick={toggle} aria-pressed={paused}>{paused ? 'Resume motion' : 'Pause motion'}</button></div></div></footer>;
}
