import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';

function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', notify);
      return () => m.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
  );
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');
export const useHover = () => useMedia('(hover: hover) and (pointer: fine)');
export const useWide = () => useMedia('(min-width: 1024px)');

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
/** Progress of `v` between `a` and `b`, eased at both ends. */
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Calls back with 0 to 1 while a tall section scrolls past the screen.
 * The section holds a sticky child, so nothing is moved or measured by hand and normal scrolling stays intact.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onChange: (progress: number) => void) {
  const callback = useRef(onChange);
  callback.current = onChange;
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
      callback.current(clamp(-box.top / Math.max(1, box.height - window.innerHeight)));
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [ref]);
}

export function useOnScreen(ref: RefObject<HTMLElement | null>, margin = '100px') {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: margin });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [ref, margin]);
  return visible;
}

export const hasWebGL = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
})();
