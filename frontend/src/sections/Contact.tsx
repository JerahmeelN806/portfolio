import { FormEvent, useEffect, useRef, useState } from "react";
import "./Contact.css";

type ContactMethod = {
  label: string;
  value: string;
  href: string;
  icon: "mail" | "github" | "globe";
  external?: boolean;
};

const contactMethods: ContactMethod[] = [
  {
    label: "Email",
    value: "jerahmeel657@gmail.com",
    href: "mailto:jerahmeel657@gmail.com",
    icon: "mail",
  },
  {
    label: "GitHub",
    value: "See my code",
    href: "https://github.com/JerahmeelN806",
    icon: "github",
    external: true,
  },
  {
    label: "Portfolio",
    value: "View my work",
    href: "https://portfolio-jnim.vercel.app/",
    icon: "globe",
    external: true,
  },
];

function ContactIcon({ type }: { type: ContactMethod["icon"] }) {
  if (type === "mail") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M3 6.75A2.75 2.75 0 0 1 5.75 4h12.5A2.75 2.75 0 0 1 21 6.75v10.5A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75Zm.4-1.1L12 12l8.6-6.35" /></svg>;
  }

  if (type === "github") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0C5.373 0 0 5.372 0 12c0 5.303 3.438 9.8 8.205 11.387.6.111.82-.258.82-.577 0-.285-.011-1.04-.017-2.04-3.338.726-4.042-1.613-4.042-1.613-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.73.083-.73 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.807 1.305 3.492.997.108-.775.418-1.305.76-1.605-2.665-.304-5.466-1.335-5.466-5.93 0-1.31.467-2.381 1.235-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23A11.49 11.49 0 0112 5.4c1.018.005 2.044.138 3.003.404 2.292-1.552 3.298-1.23 3.298-1.23.653 1.653.242 2.873.118 3.176.77.84 1.234 1.91 1.234 3.221 0 4.61-2.804 5.625-5.476 5.921.43.372.814 1.102.814 2.222 0 1.606-.015 2.899-.015 3.293 0 .321.218.694.825.576C20.565 21.796 24 17.3 24 12c0-6.628-5.373-12-12-12z" /></svg>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.15 2.46 3.25 5.46 3.25 9S14.15 18.54 12 21c-2.15-2.46-3.25-5.46-3.25-9S9.85 5.46 12 3Z" /></svg>;
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    section.querySelectorAll<HTMLElement>("[data-contact-reveal]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Replace this with an email API or form-service request when a backend is available.
    form.reset();
    setSubmitted(true);
  }

  return (
    <section ref={sectionRef} id="contact" className="contact-section">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-5xl text-white sm:text-6xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <p className="mt-4 text-gray-400">Have a project in mind? Let&apos;s build something great together.</p>
        </div>

        <div className="contact-grid mt-16">
          <form data-contact-reveal className="contact-form-card" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="your@email.com" required />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={6} placeholder="Tell me about your project..." required />
            </div>
            <button className="contact-submit" type="submit">Send message</button>
            {submitted && <p className="contact-confirmation" role="status">Thanks, I&apos;ll get back to you soon.</p>}
          </form>

          <div className="contact-methods">
            {contactMethods.map((method, index) => (
              <a data-contact-reveal className={`contact-method contact-method-delay-${index}`} key={method.label} href={method.href} target={method.external ? "_blank" : undefined} rel={method.external ? "noopener noreferrer" : undefined}>
                <span className="contact-icon"><ContactIcon type={method.icon} /></span>
                <span><span className="contact-method-label">{method.label}</span><strong>{method.value}</strong></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
