import { useEffect, useRef, useState } from 'react';
import { useHover, useReducedMotion } from '../../hooks/index.ts';

/**
 * A small dot that trails the real pointer. It grows over links and shows a word
 * over anything marked data-cursor="Drag". The normal pointer always stays visible.
 */
export default function Cursor() {
  const hover = useHover();
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<{ word: string; big: boolean }>({ word: '', big: false });
  const on = hover && !still;

  useEffect(() => {
    if (!on) return undefined;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0;
    const step = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      raf ||= requestAnimationFrame(step);
      const target = e.target instanceof Element ? e.target : null;
      const word = target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
      const big = Boolean(target?.closest('a, button'));
      setMode((m) => (m.word === (big ? '' : word) && m.big === big ? m : { word: big ? '' : word, big }));
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, [on]);

  if (!on) return null;
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none fixed left-0 top-0 z-[80] ${mode.word ? '' : 'mix-blend-difference'}`}>
      <div className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[0.8125rem] font-bold text-ink transition-[width,height] duration-300 ${mode.word ? 'size-20' : mode.big ? 'size-12' : 'size-3'}`}>{mode.word}</div>
    </div>
  );
}
