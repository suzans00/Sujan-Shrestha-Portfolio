import { useRef, useState } from 'react';
import { journey } from '../../data/portfolio.ts';
import { useReducedMotion, useScrollProgress } from '../../hooks/index.ts';
import { useLenis } from '../ui/SmoothScroll.tsx';

/** Scrolling down moves the path sideways. Without motion it is a plain list. */
export default function Journey() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const ghosts = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);
  const still = useReducedMotion();
  const lenis = useLenis();

  useScrollProgress(outer, (p) => {
    if (still) return;
    const far = track.current!.scrollWidth - window.innerWidth;
    track.current!.style.transform = `translate3d(${-p * far}px, 0, 0)`;
    ghosts.current!.style.transform = `translate3d(${-p * (ghosts.current!.scrollWidth - window.innerWidth)}px, 0, 0)`;
    bar.current!.style.transform = `scaleX(${p})`;
    let current = -1;
    [...track.current!.children].forEach((el, i) => { if (el.getBoundingClientRect().left < window.innerWidth * 0.55) current = i - 1; });
    setActive(current);
  });

  const jump = (i: number) => {
    const far = track.current!.scrollWidth - window.innerWidth;
    const el = track.current!.children[i + 1] as HTMLElement;
    const p = Math.min(1, Math.max(0, (el.offsetLeft - window.innerWidth * 0.12) / far));
    const box = outer.current!.getBoundingClientRect();
    const y = window.scrollY + box.top + p * (box.height - window.innerHeight);
    if (lenis.current) lenis.current.scrollTo(y);
    else window.scrollTo({ top: y });
  };

  if (still) {
    return (
      <section id="journey" data-tone="ink" aria-labelledby="journey-title" className="on-ink py-24">
        <div className="wrap"><h2 id="journey-title" className="title">Where I&apos;ve been</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2">{journey.map((j) => <li key={j.tab} className="border-t border-white/25 pt-6"><p className="text-white/70">{j.when}</p><h3 className="mt-3 text-4xl uppercase">{j.title}</h3><p className="mt-4 font-semibold">{j.place}</p><p className="mt-2 text-white/70">{j.text}</p></li>)}</ol>
        </div>
      </section>
    );
  }
  return (
    <section id="journey" ref={outer} data-tone="ink" aria-labelledby="journey-title" className="on-ink h-[360vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div ref={ghosts} aria-hidden="true" className="absolute left-0 top-1/2 flex w-max -translate-y-1/2 select-none gap-[14vw] whitespace-nowrap pl-[30vw] text-[min(38vh,36vw)] font-extrabold uppercase leading-none tracking-[-0.06em] text-white/[0.06]">{journey.map((j) => <span key={j.tab}>{j.ghost}</span>)}</div>
        <div className="relative z-10 flex items-center justify-end px-5 pt-24 lg:px-12">
          <span className="block h-0.5 w-40 overflow-hidden rounded bg-white/20"><span ref={bar} className="block h-full origin-left scale-x-0 bg-white" /></span>
        </div>
        <ol ref={track} className="relative flex w-max flex-1 items-center will-change-transform">
          <li className="w-[88vw] shrink-0 pl-5 lg:w-[58vw] lg:pl-[8vw]">
            <h2 id="journey-title" className="title">Where<br />I&apos;ve been</h2>
            <p className="mt-6 max-w-sm text-lg text-white/75">My degree and the training I have added alongside it.</p>
          </li>
          {journey.map((j) => (
            <li key={j.tab} className="w-[86vw] shrink-0 pr-[8vw] lg:w-[50vw]">
              <p className="flex items-center gap-4 font-semibold text-white/75">{j.when}<span aria-hidden="true" className="h-px w-16 bg-white/35" /></p>
              <h3 className="mt-5 text-[clamp(2.3rem,5.6vw,5.25rem)] uppercase">{j.title}</h3>
              <p className="mt-6 max-w-lg text-lg font-semibold leading-snug">{j.place}</p>
              <p className="mt-3 max-w-lg text-[1.0625rem] leading-relaxed text-white/70">{j.text}</p>
            </li>
          ))}
        </ol>
        <div role="group" aria-label="Jump to a step" className="relative z-10 flex flex-wrap gap-2 border-t border-white/15 px-5 py-5 lg:px-12">
          {journey.map((j, i) => <button key={j.tab} type="button" aria-pressed={active === i} onClick={() => jump(i)} className={`min-h-11 rounded-full border px-4 text-[0.9375rem] font-semibold transition-colors ${active === i ? 'border-white bg-white text-ink' : 'border-white/25 hover:border-white'}`}>{j.tab}</button>)}
        </div>
      </div>
    </section>
  );
}
