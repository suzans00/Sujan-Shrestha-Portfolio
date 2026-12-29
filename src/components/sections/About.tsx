import { useRef } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import engraving from '../../assets/photos/engraving.webp';
import trek from '../../assets/photos/trek.webp';
import { about, profile } from '../../data/portfolio.ts';
import { smooth, useReducedMotion, useScrollProgress } from '../../hooks/index.ts';
import Reveal from '../ui/Reveal.tsx';

/** A window opens in the engraved sky, grows with the scroll and becomes the photograph. */
export default function About() {
  const scene = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const sky = useRef<HTMLImageElement>(null);
  const left = useRef<HTMLSpanElement>(null);
  const right = useRef<HTMLSpanElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useScrollProgress(scene, (raw) => {
    const p = still ? 1 : raw;
    const wide = window.innerWidth >= 1024;
    const grow = smooth(0.12, 0.72, p);
    const w0 = wide ? 27 : 62, h0 = wide ? 60 : 42; // size of the window at the start, in % of the screen
    const w = w0 + (wide ? 92 - w0 : 100 - w0) * grow;
    const h = h0 + (wide ? 84 - h0 : 100 - h0) * grow;
    panel.current!.style.clipPath = `inset(${(100 - h) / 2}% ${(100 - w) / 2}% round ${28 * (wide ? 1 : 1 - grow)}px)`;
    // He stands left of centre in the photograph, so it starts shifted to put him in the window.
    photo.current!.style.transform = `translate3d(${wide ? (1 - grow) * 27 : 0}%, 0, 0) scale(${1.32 - grow * 0.3})`;
    sky.current!.style.transform = `scale(${1.04 + p * 0.14})`;
    const away = smooth(0.1, 0.6, p);
    left.current!.style.transform = wide ? `translate3d(${-away * 45}vw, 0, 0)` : `translate3d(0, ${-away * 45}vh, 0)`;
    right.current!.style.transform = wide ? `translate3d(${away * 45}vw, 0, 0)` : `translate3d(0, ${away * 45}vh, 0)`;
    const text = smooth(0.68, 0.86, p);
    copy.current!.style.opacity = `${text}`;
    copy.current!.style.transform = `translate3d(0, ${(1 - text) * 40}px, 0)`;
    copy.current!.style.visibility = text < 0.02 ? 'hidden' : 'visible';
  });

  return (
    <section id="about" data-tone="ink" aria-label="About me" className="on-ink">
      <div ref={scene} className={still ? '' : 'h-[240vh]'}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <img ref={sky} src={engraving} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/25" />
          <div ref={panel} className="absolute inset-0" style={{ clipPath: 'inset(24% 35% round 28px)' }}>
            <img ref={photo} src={trek} alt={`${profile.name} in front of snow-covered mountains in Nepal`} className="h-full w-full object-cover object-[27%_50%] lg:object-[50%_42%]" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_12_19/0.45),transparent_30%,transparent_52%,rgb(11_12_19/0.88))]" />
          </div>
          <h2 className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-[16vh] text-[clamp(3.6rem,9.5vw,9rem)] font-extrabold uppercase [text-shadow:0_4px_40px_rgb(11_12_19/0.75)] lg:flex-row lg:px-[4vw] lg:py-0">
            <span ref={left}>About </span><span ref={right}>me</span>
          </h2>
          <div ref={copy} style={{ opacity: still ? 1 : 0 }} className="absolute inset-0 flex flex-col justify-between px-5 pb-10 pt-24 lg:px-[7vw] lg:pb-[12vh] lg:pt-[12vh]">
            <div className="flex items-start justify-between gap-6">
              <p className="max-w-[15ch] text-[clamp(1.6rem,3.2vw,3rem)] font-bold leading-[1.02] tracking-[-0.04em]">{about.panelHeading}</p>
              <p className="flex items-center gap-1.5 pt-2 text-[0.9375rem] font-semibold"><MapPin size={16} aria-hidden="true" /> {profile.location}</p>
            </div>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-md text-lg leading-snug text-white/90">{about.panelText}</p>
              <div className="flex gap-2.5"><a href="#contact" className="btn btn-light">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></a><a href="#services" className="btn btn-line">Services</a></div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap grid gap-14 py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-24 lg:py-40">
        <Reveal>
          <p className="text-[clamp(1.35rem,2.15vw,1.95rem)] font-medium leading-[1.42] tracking-[-0.02em]">{about.introduction}</p>
          <h3 className="mt-14 text-lg font-bold tracking-[-0.02em]">Technical interests</h3>
          <ul className="mt-4 flex flex-wrap gap-2">{about.interests.map((i) => <li key={i} className="chip">{i}</li>)}</ul>
        </Reveal>
        <dl>
          {about.parts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="border-t border-white/20 py-8 first:pt-6">
              <dt className="text-[1.75rem] font-bold tracking-[-0.035em]">{p.title}</dt>
              <dd className="mt-3 text-[1.0625rem] leading-relaxed text-white/70">{p.text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
