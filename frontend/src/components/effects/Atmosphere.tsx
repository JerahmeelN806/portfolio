import { useEffect, useId, useRef } from 'react';
import { useAnimation } from '../animations/preferences';

export function WaveLines({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 1440 310" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="1440" y1="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#18deff" /><stop offset=".33" stopColor="#2466ff" stopOpacity=".14" /><stop offset=".69" stopColor="#4254ff" stopOpacity=".52" /><stop offset="1" stopColor="#18deff" />
        </linearGradient>
        <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1665ff" stopOpacity=".35" /><stop offset="1" stopColor="#032053" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="wave-field">
        <path d="M-40 175C190 6 339 289 667 245S1018 275 1480 105V310H-40Z" fill={`url(#${id}-fill)`} />
        {Array.from({ length: 18 }, (_, index) => (
          <path key={index} d={`M-40 ${85 + index * 6}C168 ${8 + index * 8} 355 ${298 - index * 3} 655 ${255 - index * 2}S1018 ${257 + index * 2} 1480 ${55 + index * 5}`}
            stroke={`url(#${id})`} strokeWidth={index % 6 === 0 ? 1.6 : 0.65} opacity={index % 6 === 0 ? 0.92 : 0.25} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}

export function Atmosphere() {
  const layer = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();
  useEffect(() => {
    if (!enabled || !matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    const update = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        layer.current?.style.setProperty('--cursor-x', `${event.clientX}px`);
        layer.current?.style.setProperty('--cursor-y', `${event.clientY}px`);
      });
    };
    window.addEventListener('pointermove', update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', update); };
  }, [enabled]);
  return (
    <div ref={layer} className="atmosphere" aria-hidden="true">
      <div className="atmosphere-grid" />
      <div className="aurora aurora--top" />
      <div className="aurora aurora--bottom" />
      <div className="cursor-light" />
      <div className="particle-field">
        {Array.from({ length: 19 }, (_, index) => <i key={index} style={{
          left: `${(index * 37 + 11) % 100}%`, top: `${(index * 59 + 9) % 100}%`, animationDelay: `${-index * 0.61}s`,
        }} />)}
      </div>
      <WaveLines className="atmosphere-waves" />
    </div>
  );
}
