import { useId, useRef } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useAnimation } from '../animations/preferences';
import { TextReveal } from '../animations/Reveal';
import type { Technology } from '../../data/profile';

export function WebsyMark({ className = '', stroke = false }: { className?: string; stroke?: boolean }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 40 32" fill="none" aria-hidden="true">
      <defs><linearGradient id={id} x1="2" x2="37" y1="28" y2="4" gradientUnits="userSpaceOnUse"><stop stopColor="#b91c0c" /><stop offset="1" stopColor="#ff451c" /></linearGradient></defs>
      <path className={stroke ? 'logo-draw' : undefined} d="m4 8 6.2 12m4.2-12 7.8 15.5L30 8m1 12.5L37 8" stroke={`url(#${id})`} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
    </svg>
  );
}

export function Brand() {
  return <Link className="brand" to="/" aria-label="Websy home"><WebsyMark /><span>Websy<span className="brand-period">.</span></span></Link>;
}

export function Eyebrow({ children, icon: Icon }: { children: ReactNode; icon?: LucideIcon }) {
  return <span className="eyebrow">{Icon && <Icon size={13} />}<span>{children}</span></span>;
}

export function PageHeading({ label, icon, lines, accent, description }: { label: string; icon: LucideIcon; lines: string[]; accent: number; description?: string }) {
  return (
    <header className="section-heading">
      <div><Eyebrow icon={icon}>{label}</Eyebrow><TextReveal lines={lines} accent={accent} /></div>
      {description && <p>{description}</p>}
    </header>
  );
}

type ButtonProps = { children: ReactNode; variant?: 'primary' | 'secondary' | 'icon'; className?: string; label?: string;
  onClick?: () => void; type?: 'button' | 'submit'; to?: string; href?: string; download?: boolean; target?: string; rel?: string };

export function MagneticButton({ children, variant = 'secondary', className = '', label, onClick, type = 'button', to, href, download, target, rel }: ButtonProps) {
  const { enabled } = useAnimation();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 260, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 260, damping: 18 });
  const reset = () => { x.set(0); y.set(0); };
  const move = (event: PointerEvent<HTMLSpanElement>) => {
    if (!enabled || event.pointerType !== 'mouse' || !matchMedia('(pointer: fine)').matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - left - width / 2) * 0.13);
    y.set((event.clientY - top - height / 2) * 0.2);
  };
  const classes = `button button--${variant} ${className}`;
  return (
    <span className="button-wrap" onPointerMove={move} onPointerLeave={reset}>
      <motion.span className="button-motion" style={enabled ? { x: smoothX, y: smoothY } : undefined} whileTap={enabled ? { scale: 0.97 } : undefined}>
        {to ? <Link to={to} className={classes} aria-label={label} onClick={onClick}>{children}</Link>
          : href ? <a href={href} className={classes} aria-label={label} download={download || undefined} target={target} rel={rel}>{children}</a>
            : <button type={type} className={classes} aria-label={label} onClick={onClick}>{children}</button>}
      </motion.span>
    </span>
  );
}

export function InteractiveCard({ children, className = '', accent, tilt = false }: { children: ReactNode; className?: string; accent?: string; tilt?: boolean }) {
  const pointer = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType !== 'mouse' || !matchMedia('(pointer: fine)').matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    const element = pointer.current;
    element?.style.setProperty('--glow-x', `${x * 100}%`);
    element?.style.setProperty('--glow-y', `${y * 100}%`);
    if (tilt) {
      element?.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
      element?.style.setProperty('--tilt-y', `${(x - 0.5) * 6}deg`);
    }
  };
  const reset = () => {
    pointer.current?.style.setProperty('--tilt-x', '0deg');
    pointer.current?.style.setProperty('--tilt-y', '0deg');
  };
  return (
    <div className={`glass interactive-card ${className}`} ref={pointer} onPointerMove={move} onPointerLeave={reset}
      style={accent ? { '--card-accent': accent } as CSSProperties : undefined}>
      {children}
    </div>
  );
}

export function TechIcon({ tech }: { tech: Technology }) {
  const Icon = tech.icon;
  return (
    <span className="tech-icon" style={{ '--tech-color': tech.color } as CSSProperties}>
      <span aria-hidden="true">{Icon ? <Icon size={24} strokeWidth={1.7} /> : tech.glyph}</span>
      <span>{tech.name}</span>
    </span>
  );
}
