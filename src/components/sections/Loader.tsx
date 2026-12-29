import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { profile } from '../../data/portfolio.ts';
import { useReducedMotion } from '../../hooks/index.ts';

const RING = (() => {
  // A circle whose edge ripples nine times. It starts at the right, where the full stop sits.
  const points = Array.from({ length: 181 }, (_, i) => {
    const a = 0.09 + (i / 180) * Math.PI * 2;
    const r = 150 + Math.cos(a * 9) * 8;
    return `${(200 + Math.cos(a) * r).toFixed(1)} ${(200 + Math.sin(a) * r).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
})();

/** The full stop leaves the name, draws a ring around it and comes back. Click to skip. */
export default function Loader({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const still = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (still) { setDrawn(true); return undefined; }
    const length = path.current!.getTotalLength();
    path.current!.style.strokeDasharray = `${length}`;
    const s = { t: 0 };
    const place = () => {
      const p = path.current!.getPointAtLength(s.t * length);
      dot.current!.setAttribute('cx', `${p.x}`);
      dot.current!.setAttribute('cy', `${p.y}`);
      path.current!.style.strokeDashoffset = `${length * (1 - s.t)}`;
    };
    place();
    const timeline = gsap.timeline({ onComplete: () => setDrawn(true) })
      .from('.loader-letter', { yPercent: 110, duration: 0.7, stagger: 0.05, ease: 'power4.out' })
      .to(s, { t: 1, duration: 1.5, ease: 'power2.inOut', onUpdate: place }, 0.35);
    const limit = setTimeout(() => setDrawn(true), 4500);
    return () => { timeline.kill(); clearTimeout(limit); };
  }, [still]);

  useEffect(() => {
    if (!drawn || !ready || gone) return undefined;
    onDone();
    const t = gsap.to(root.current, { yPercent: -100, duration: still ? 0 : 0.95, ease: 'power4.inOut', onComplete: () => setGone(true) });
    return () => { t.kill(); };
  }, [drawn, ready, gone, still, onDone]);

  if (gone) return null;
  return (
    <div ref={root} role="status" aria-label="Loading" onClick={() => setDrawn(true)} className="fixed inset-0 z-[100] grid place-items-center bg-ink">
      <div className="relative w-[min(78vw,26rem)]" aria-hidden="true">
        <svg viewBox="0 0 400 400" className="w-full overflow-visible">
          <path ref={path} d={RING} fill="none" stroke="#fff" strokeWidth="1.6" />
          <circle ref={dot} r="6" fill="#fff" />
        </svg>
        <p className="absolute inset-0 flex items-center justify-center overflow-hidden text-[clamp(2.2rem,9.5vw,3.4rem)] font-extrabold tracking-[0.16em]">
          <span className="flex overflow-hidden pl-[0.16em]">{profile.logo.split('').map((l, i) => <span key={i} className="loader-letter block">{l}</span>)}</span>
        </p>
      </div>
    </div>
  );
}
