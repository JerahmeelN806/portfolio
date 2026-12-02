import { Github, Mail, Send } from 'lucide-react';
import { Sculpture } from '../components/three/Sculpture';
import { InteractiveCard, PageHeading } from '../components/ui/Primitives';
import { profile } from '../data/profile';
import { ContactForm } from '../features/contact/ContactForm';

export default function Contact() {
  return <section className="container-width page-section contact-page">
    <PageHeading label="Get in Touch" icon={Mail} lines={['Have something', 'worth building?']} accent={1}
      description="I’m open to remote opportunities, collaborations, and conversations about what you’re building." />
    <div className="contact-grid">
      <div className="contact-aside">
        <InteractiveCard className="contact-methods">
          <a href={`mailto:${profile.email}`}><Mail /><span><strong>Email</strong><small>{profile.email}</small></span></a>
          <a href={profile.github}><Github /><span><strong>GitHub</strong><small>github.com/JerahmeelN806</small></span></a>
          <div><Send /><span><strong>Availability</strong><small>Open to remote opportunities</small></span></div>
        </InteractiveCard>
        <Sculpture kind="envelope" />
      </div>
      <ContactForm />
    </div>
  </section>;
}
