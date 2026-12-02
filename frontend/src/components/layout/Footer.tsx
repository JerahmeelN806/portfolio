import { Github, Mail, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { useAnimation } from '../animations/preferences';
import { Brand } from '../ui/Primitives';

export function Footer() {
  const { paused, toggle } = useAnimation();
  return (
    <footer className="site-footer">
      <div className="container-width footer-inner">
        <div><Brand /><p>Portfolio of {profile.name}</p></div>
        <div className="footer-links">
          <Link to="/projects">Projects</Link><a href={profile.github}><Github size={16} />GitHub</a>
          <a href={`mailto:${profile.email}`}><Mail size={16} />Email</a>
          <button type="button" onClick={toggle} aria-pressed={paused}>{paused ? <Play size={15} /> : <Pause size={15} />} Pause motion</button>
        </div>
      </div>
    </footer>
  );
}
