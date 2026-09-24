import { useId } from "react";
import "./Footer.css";

const footerLinks = [
  { label: "GitHub", href: "https://github.com/JerahmeelN806", external: true },
  { label: "Portfolio", href: "https://portfolio-jnim.vercel.app/", external: true },
  { label: "Email", href: "mailto:jerahmeel657@gmail.com", external: false },
];

export default function Footer() {
  const pathId = useId().replace(/:/g, "");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-badge" aria-label="Websy frontend developer">
          <svg className="footer-badge-text" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id={pathId} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
            </defs>
            <text>
              <textPath href={`#${pathId}`} startOffset="0%">
                WEBSY • FRONTEND DEV • WEBSY • FRONTEND DEV • WEBSY • FRONTEND DEV •
              </textPath>
            </text>
          </svg>
          <span className="footer-badge-icon" aria-hidden="true">&lt;/&gt;</span>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              {link.label}
              {link.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          ))}
        </nav>

        <p className="footer-copyright">© {currentYear} Jerahmeel Njoku. Built with passion.</p>

        <a className="footer-back-to-top" href="#home">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m6 14 6-6 6 6" /></svg>
          Back to Top
        </a>
      </div>
    </footer>
  );
}
