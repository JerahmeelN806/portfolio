import { MotionConfig, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { AnimationContext } from './preferences';

export function MotionProvider({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const enabled = !prefersReduced && !paused;

  return <AnimationContext.Provider value={{ enabled, paused, toggle: () => setPaused((value) => !value) }}>
    <MotionConfig reducedMotion={enabled ? 'never' : 'always'}>
      <div className="motion-root" data-motion={enabled ? 'on' : 'off'}>{children}</div>
    </MotionConfig>
  </AnimationContext.Provider>;
}
