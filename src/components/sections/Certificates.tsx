import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { certificates } from '../../data/portfolio.ts';
import { clamp, smooth, useReducedMotion, useScrollProgress } from '../../hooks/index.ts';
import { certificateImages } from '../../lib/assets.ts';
import Modal from '../ui/Modal.tsx';
import { useLenis } from '../ui/SmoothScroll.tsx';

type Certificate = (typeof certificates)[number];
const N = certificates.length;
const TURN = 360 / N;
const RING_END = 0.3; // share of the scroll spent as a flat ring

function Face({ c }: { c: Certificate }) {
  if (c.image) return <img src={certificateImages[c.image]} alt="" draggable={false} className="h-full w-full bg-white object-cover" />;
  return <span className="flex h-full w-full flex-col justify-between bg-ink p-[9%] text-left text-white"><span className="text-[clamp(1.4rem,3.4vw,3rem)] font-extrabold leading-none tracking-[-0.05em]">{c.name}</span><span className="text-[clamp(0.75rem,1.2vw,1rem)] font-medium">{c.issuer}<br />{c.date}</span></span>;
}

function Lightbox({ c, onClose }: { c: Certificate; onClose: () => void }) {
  return (
    <Modal label={c.name} onClose={onClose} className="!m-auto !w-[min(100%-1.5rem,62rem)] !rounded-3xl">
      {c.image ? <img src={certificateImages[c.image]} alt={`Certificate for ${c.name}, issued by ${c.issuer} on ${c.date}`} className="w-full bg-white" /> : <p className="px-8 pb-4 pt-16 text-2xl font-semibold tracking-[-0.02em]">I am studying for this one now. The certificate goes here when it is earned.</p>}
      <p className="p-6"><strong className="font-bold">{c.name}</strong><span className="text-ink/70">, {c.issuer}, {c.date}</span></p>
    </Modal>
  );
}

/** Six certificates start as a flat hexagon, then tip over into a drum that turns with the scroll. */
export default function Certificates() {
  const outer = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const middle = useRef<HTMLParagraphElement>(null);
  const names = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; scroll: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Certificate | null>(null);
  const still = useReducedMotion();
  const lenis = useLenis();

  useScrollProgress(outer, (p) => {
    if (still) return;
    const d = smooth(0.08, RING_END, p);
    const along = clamp((p - RING_END) / (0.96 - RING_END)) * (N - 1);
    const whole = Math.floor(along);
    const spin = whole + smooth(0.22, 0.78, along - whole); // rests a moment on every card
    const h = cards.current[0]?.offsetHeight ?? 200;
    const radius = h * 1.22;
    cards.current.forEach((card, i) => {
      if (!card) return;
      const angle = (i - spin) * TURN;
      const flat = 1 - d;
      const scale = 0.5 + 0.5 * d;
      const ring = i * TURN + p * 60;
      card.style.transform = `translate(-50%, -50%) translateZ(${-radius * d}px) rotateX(${-angle * d}deg) rotateZ(${ring * flat}deg) translate3d(0, ${-h * 0.83 * flat}px, ${radius * d}px) scale(${scale})`;
      const facing = Math.cos((angle * Math.PI) / 180);
      card.style.opacity = `${flat + d * smooth(-0.1, 0.55, facing)}`;
      card.style.pointerEvents = d > 0.5 && facing < 0.3 ? 'none' : 'auto';
      card.style.zIndex = `${Math.round(facing * 10) + 10}`;
    });
    middle.current!.style.opacity = `${1 - smooth(0.05, 0.2, p)}`;
    names.current!.style.opacity = `${smooth(RING_END - 0.08, RING_END + 0.02, p)}`;
    setActive(Math.round(spin));
  });

  const scrollTo = (i: number) => {
    const box = outer.current!.getBoundingClientRect();
    const p = RING_END + (i / (N - 1)) * (0.96 - RING_END);
    const y = window.scrollY + box.top + p * (box.height - window.innerHeight);
    if (lenis.current) lenis.current.scrollTo(y);
    else window.scrollTo({ top: y });
  };
  const move = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d || e.pointerType === 'touch') return;
    const by = d.y - e.clientY;
    if (Math.abs(by) > 6) d.moved = true;
    if (!d.moved) return;
    if (lenis.current) lenis.current.scrollTo(d.scroll + by * 2.2, { immediate: true });
    else window.scrollTo(0, d.scroll + by * 2.2);
  };

  const heading = <h2 id="certificates-title" className="title">Certificates</h2>;
  if (still) {
    return (
      <section id="certificates" data-tone="paper" aria-labelledby="certificates-title" className="on-paper py-24">
        <div className="wrap">{heading}
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{certificates.map((c) => <li key={c.name}><button type="button" onClick={() => setOpen(c)} className="block aspect-[1.414] w-full overflow-hidden rounded-2xl" aria-label={`Open ${c.name}`}><Face c={c} /></button><p className="mt-3 font-bold">{c.name}</p><p className="text-[0.9375rem] text-ink/70">{c.issuer}, {c.date}</p></li>)}</ul>
        </div>
        {open && <Lightbox c={open} onClose={() => setOpen(null)} />}
      </section>
    );
  }
  const c = certificates[active];
  return (
    <section id="certificates" ref={outer} data-tone="paper" aria-labelledby="certificates-title" className="on-paper h-[400vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden" data-cursor="Drag"
        onPointerDown={(e) => { drag.current = { y: e.clientY, scroll: window.scrollY, moved: false }; }} onPointerMove={move} onPointerUp={() => { setTimeout(() => { drag.current = null; }); }} onPointerLeave={() => { drag.current = null; }}>
        <div className="pointer-events-none absolute inset-x-0 top-24 z-10 px-5 lg:px-12"><h2 id="certificates-title" className="text-[clamp(2.2rem,4.6vw,4.25rem)] uppercase">Certificates</h2></div>
        <div className="absolute inset-0 [perspective:1500px] [transform-style:preserve-3d]">
          {certificates.map((cert, i) => (
            <button key={cert.name} type="button" ref={(el) => { cards.current[i] = el; }} onClick={() => { if (!drag.current?.moved) setOpen(cert); }} onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) scrollTo(i); }} aria-label={`Open ${cert.name}, ${cert.issuer}`}
              className="absolute left-1/2 top-[53%] aspect-[1.414] w-[min(62vw,27rem,56svh)] overflow-hidden rounded-xl shadow-[0_24px_60px_-20px_rgb(11_12_19/0.45)] [backface-visibility:hidden] lg:w-[min(34vw,56svh)]"><Face c={cert} /></button>
          ))}
        </div>
        <p ref={middle} className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 text-center text-[clamp(1.1rem,2vw,1.75rem)] font-bold tracking-[-0.03em]">Training 2026</p>
        <div ref={names} className="opacity-0">
          <div aria-live="polite" className="pointer-events-none absolute bottom-8 left-5 max-w-[60vw] lg:bottom-auto lg:left-12 lg:top-[53%] lg:max-w-[20vw] lg:-translate-y-1/2">
            <p className="text-[clamp(1.25rem,2.3vw,2.1rem)] font-bold uppercase leading-[1.02] tracking-[-0.04em]">{c.name}</p>
            <p className="mt-2 text-[0.9375rem] text-ink/70">{c.issuer}<br />{c.date}</p>
          </div>
          <ul className="absolute right-12 top-28 hidden text-right font-mono text-[0.8125rem] lg:block">
            {certificates.map((x, i) => <li key={x.name}><button type="button" onClick={() => scrollTo(i)} aria-current={i === active} className={`min-h-7 underline-offset-4 transition-opacity ${i === active ? 'font-semibold underline' : 'opacity-60 hover:opacity-100'}`}>{x.name}</button></li>)}
          </ul>
          <button type="button" onClick={() => setOpen(c)} className="btn btn-dark absolute bottom-8 right-5 lg:right-12">Open <ArrowUpRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      {open && <Lightbox c={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
