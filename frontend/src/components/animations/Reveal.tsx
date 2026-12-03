import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { gsap } from './platform';
import { useAnimation } from './preferences';

export function TextReveal({ id, lines, accent = -1, underline = false }: { id?: string; lines: string[]; accent?: number; underline?: boolean }) {
  const title = useRef<HTMLHeadingElement>(null);
  const { enabled } = useAnimation();

  useLayoutEffect(() => {
    if (!enabled || !title.current) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.from('[data-word]', { yPercent: 113, filter: 'blur(8px)', duration: 0.73, stagger: 0.042 });
      if (underline) {
        timeline.from('[data-underline]', { strokeDashoffset: 1, duration: 0.7 }, '-=0.38');
      }
    }, title);
    return () => context.revert();
  }, [enabled, underline]);

  return (
    <h1 id={id} ref={title} className="page-title" aria-label={lines.join(' ')}>
      {lines.map((line, index) => (
        <span key={line} aria-hidden="true" className={index === accent ? 'title-line title-accent' : 'title-line'}>
          {line.split(' ').map((word, wordIndex) => (
            <span className="word-mask" key={`${word}-${wordIndex}`}><span data-word>{word}</span></span>
          ))}
          {index === accent && underline && (
            <svg className="title-underline" viewBox="0 0 450 20" preserveAspectRatio="none" fill="none">
              <path data-underline d="M4 15C134 4 300 1 446 8" pathLength="1" strokeDasharray="1" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </span>
      ))}
    </h1>
  );
}

export function MaskReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();

  useLayoutEffect(() => {
    const element = scope.current;
    if (!enabled || !element) return;
    const context = gsap.context(() => {
      gsap.from(element, {
        clipPath: 'inset(9% 0% 28% 0% round 18px)',
        y: 24,
        duration: 1.05,
        ease: 'power3.out',
        clearProps: 'clipPath,transform',
        scrollTrigger: { trigger: element, start: 'top 91%', once: true },
      });
    }, element);
    return () => context.revert();
  }, [enabled]);

  return <div className={className} ref={scope}>{children}</div>;
}

export function StaggerReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();

  useLayoutEffect(() => {
    const element = scope.current;
    if (!enabled || !element || !element.children.length) return;
    const context = gsap.context(() => {
      gsap.from(element.children, {
        opacity: 0.38, y: 24, duration: 0.72, stagger: 0.09, ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
      });
    }, element);
    return () => context.revert();
  }, [enabled]);

  return <div ref={scope} className={className}>{children}</div>;
}
