import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../animations/platform';
import { useAnimation } from '../animations/preferences';

type Kind = 'hex' | 'arches' | 'rings' | 'ribbon';

function Art({ kind }: { kind: Kind }) {
  if (kind === 'hex') return <>{Array.from({ length: 11 }, (_, i) => <polygon key={i} points="80,12 135,44 135,107 80,139 25,107 25,44" transform={`translate(${i * 1.6} ${i * -1.3}) scale(${1 - i * .047})`} />)}</>;
  if (kind === 'arches') return <>{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${18 + i * 4} 142V${74 - i * 1.5}a${58 - i * 2} ${58 - i * 2} 0 0 1 ${116 - i * 4} 0v${68 + i * 1.5}`} />)}</>;
  if (kind === 'rings') return <>{Array.from({ length: 15 }, (_, i) => <ellipse key={i} cx="80" cy="80" rx={64 - i * 3.4} ry={64 - i * 3.4} transform={`rotate(${i * 7} 80 80)`} />)}</>;
  return <>{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${24 + i * 5} 24 C${147 - i * 2} ${13 + i * 3}, ${15 + i * 2} ${112 - i * 2}, ${126 - i * 3} 138`} />)}</>;
}

export function ServiceArtwork({ kind }: { kind: Kind }) {
  const ref = useRef<SVGSVGElement>(null);
  const { enabled } = useAnimation();
  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg || !enabled) return;
    const strokes = svg.querySelectorAll('path, polygon, ellipse');
    gsap.set(strokes, { opacity: 0 });
    // Stroke dash lengths are measured by the browser, avoiding a paid DrawSVG dependency.
    strokes.forEach((stroke) => {
      const length = (stroke as SVGGeometryElement).getTotalLength();
      (stroke as SVGElement).style.strokeDasharray = String(length);
      (stroke as SVGElement).style.strokeDashoffset = String(length);
    });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      gsap.to(strokes, { opacity: 1, strokeDashoffset: 0, duration: 1.3, stagger: .035, ease: 'power2.out' });
      observer.disconnect();
    }, { threshold: .2 });
    observer.observe(svg);
    return () => { observer.disconnect(); gsap.killTweensOf(strokes); };
  }, [enabled]);
  return <svg ref={ref} className={`service-art service-art--${kind}`} viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth=".75" aria-hidden="true"><g><Art kind={kind} /></g></svg>;
}
