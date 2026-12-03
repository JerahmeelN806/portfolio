import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { PointerEvent, ReactNode, RefObject } from 'react';
import { useAnimation } from '../animations/preferences';
import { WebsyMark } from '../ui/Primitives';

export type SculptureKind = 'glass' | 'envelope' | 'hero';
export type PointerVector = { x: number; y: number };
export type SceneProps = {
  kind: SculptureKind;
  pointer: RefObject<PointerVector>;
  element: RefObject<HTMLDivElement | null>;
  active: boolean;
  quality: number;
  onReady: (ready: boolean) => void;
};

const Scene = lazy(() => import('./SculptureScene'));
let compatible: boolean | undefined;

function supportsWebGL() {
  if (compatible !== undefined) return compatible;
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    compatible = !!gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch { compatible = false; }
  return compatible;
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export function Sculpture({ kind, compact = false }: { kind: SculptureKind; compact?: boolean }) {
  const { enabled } = useAnimation();
  const element = useRef<HTMLDivElement>(null);
  const pointer = useRef<PointerVector>({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [quality, setQuality] = useState(0);

  useEffect(() => {
    const target = element.current;
    if (!enabled || compact || !target) return;
    const media = matchMedia('(pointer: fine) and (min-width: 720px)');
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (device.connection?.saveData || (device.deviceMemory ?? 8) < 4) return;
    let visible = false;
    const refresh = () => {
      if (!media.matches || !visible || document.hidden) {
        setActive(false);
        if (!media.matches) setQuality(0);
      } else if (supportsWebGL()) {
        setQuality(navigator.hardwareConcurrency > 5 ? 2 : 1);
        setActive(true);
      }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    observer.observe(target);
    document.addEventListener('visibilitychange', refresh);
    media.addEventListener('change', refresh);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', refresh);
      media.removeEventListener('change', refresh);
    };
  }, [compact, enabled]);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    pointer.current = { x: (event.clientX - box.left) / box.width * 2 - 1, y: (event.clientY - box.top) / box.height * 2 - 1 };
  };

  return (
    <div ref={element} className={`sculpture sculpture--${kind}${compact ? ' sculpture--compact' : ''}`} aria-hidden="true"
      onPointerMove={move} onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}>
      <div className="sculpture-halo" />
      {kind === 'hero' && <div className="hero-sculpture-fallback" style={{ opacity: enabled && drawn ? 0 : 1 }}>
        <span>W</span><i />
      </div>}
      {kind === 'glass' && <div className="glass-fallback" style={{ opacity: enabled && drawn ? 0 : 1 }}>
        <i /><i /><i /><i><WebsyMark /></i>
      </div>}
      {kind === 'envelope' && <div className="envelope-fallback" style={{ opacity: enabled && drawn ? 0 : 1 }}>
        <div className="envelope-orbit" /><div className="envelope-body"><i /><WebsyMark /></div>
      </div>}
      {enabled && quality > 0 && (
        <div className="sculpture-canvas" data-webgl={drawn ? 'ready' : 'loading'}>
          <SceneBoundary><Suspense fallback={null}>
            <Scene kind={kind} pointer={pointer} element={element} active={active} quality={quality} onReady={setDrawn} />
          </Suspense></SceneBoundary>
        </div>
      )}
    </div>
  );
}
