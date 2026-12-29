import { createContext, useContext, useEffect, useRef, type ReactNode, type RefObject } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from '../../hooks/index.ts';

const Context = createContext<RefObject<Lenis | null>>({ current: null });
export const useLenis = () => useContext(Context);

/** Eased wheel scrolling on desktop. Touch screens and reduced motion keep the browser's own scrolling. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const still = useReducedMotion();
  useEffect(() => {
    if (still) return undefined;
    const instance = new Lenis({ lerp: 0.11, anchors: true, autoRaf: true });
    lenis.current = instance;
    return () => { instance.destroy(); lenis.current = null; };
  }, [still]);
  return <Context.Provider value={lenis}>{children}</Context.Provider>;
}
