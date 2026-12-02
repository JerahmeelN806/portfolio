import { createContext, useContext } from 'react';

export const AnimationContext = createContext({ enabled: false, paused: false, toggle: () => {} });

export function useAnimation() {
  return useContext(AnimationContext);
}
