import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileDown } from 'lucide-react';
import dark from '../../assets/photos/portrait-dark.webp';
import lit from '../../assets/photos/portrait-lit.webp';
import { profile, socials } from '../../data/portfolio.ts';
import { hasWebGL, smooth, useHover, useOnScreen, useReducedMotion, useScrollProgress } from '../../hooks/index.ts';
import CVLink from '../ui/CVLink.tsx';
import Icon from '../ui/Icon.tsx';

const Terrain = lazy(() => import('../three/Terrain.tsx'));

export class Boundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

/** Two copies of the same photograph. The pointer carries a light that uncovers the bright one. */
function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const hover = useHover();
  const still = useReducedMotion();
  const visible = useOnScreen(ref);

  useEffect(() => {
    if (still || !visible) return undefined;
    let raf = 0, x = 0.7, y = 0.3, tx = 0.7, ty = 0.3, moved = 0;
    const move = (e: PointerEvent) => {
      const b = ref.current!.getBoundingClientRect();
      tx = Math.max(-0.3, Math.min(1.3, (e.clientX - b.left) / b.width));
      ty = Math.max(-0.2, Math.min(1.1, (e.clientY - b.top) / b.height));
      moved = performance.now();
    };
    const step = (now: number) => {
      if (!moved || now - moved > 6000) { // without a pointer the light wanders by itself
        tx = 0.5 + Math.cos(now / 2100) * 0.34;
        ty = 0.4 + Math.sin(now / 1500) * 0.18;
      }
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      const el = ref.current;
      if (el) {
        el.style.setProperty('--x', `${x * 100}%`);
        el.style.setProperty('--y', `${y * 100}%`);
        el.style.transform = `translate3d(${(0.5 - x) * 14}px, ${(0.5 - y) * 8}px, 0)`;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    if (hover) window.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, [hover, still, visible]);

  const mask = still ? undefined : 'radial-gradient(circle at var(--x, 70%) var(--y, 30%), #000 6%, rgb(0 0 0 / 0.55) 24%, transparent 46%)';
  return (
    <div ref={ref} className="relative h-full will-change-transform">
      <img src={dark} alt={`Portrait of ${profile.name}`} width={1150} height={1303} fetchPriority="high" className="h-full w-auto max-w-none" />
      <img src={lit} alt="" width={1150} height={1303} className="absolute inset-0 h-full w-full" style={{ maskImage: mask, WebkitMaskImage: mask }} />
    </div>
  );
}

export default function Hero({ start, onReady }: { start: boolean; onReady: () => void }) {
  const still = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const words = useRef<HTMLHeadingElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(section);
  const [three, setThree] = useState(hasWebGL);
  const fail = useCallback(() => { setThree(false); onReady(); }, [onReady]);
  useEffect(() => { if (!three) onReady(); }, [three, onReady]);

  // Scrolling away: the name lifts faster than the portrait.
  const wrapper = useRef<HTMLDivElement>(null);
  useScrollProgress(wrapper, () => {
    if (still) return;
    const p = smooth(0, 1, -wrapper.current!.getBoundingClientRect().top / window.innerHeight);
    words.current!.style.transform = `translate3d(0, ${p * -90}px, 0)`;
    face.current!.style.transform = `translate3d(-50%, ${p * 50}px, 0)`;
  });

  const show = start || still;
  const rise = (delay: number) => ({ initial: still ? false as const : { opacity: 0, y: 22 }, animate: show ? { opacity: 1, y: 0 } : undefined, transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const } });

  return (
    <div ref={wrapper}>
      <section ref={section} id="home" data-tone="paper" className="on-paper relative flex min-h-[max(100svh,42rem)] flex-col overflow-hidden lg:block lg:h-[max(100svh,44rem)]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_30%,#f8f7f5,transparent)]" />
        {three && (
          <div aria-hidden="true" className="absolute inset-0">
            <Boundary onFail={fail}><Suspense fallback={null}><Terrain still={still} paused={!visible} onReady={onReady} /></Suspense></Boundary>
          </div>
        )}

        <h1 ref={words} className="relative z-10 pt-[6.5rem] text-center text-[19.5vw] font-extrabold uppercase leading-[0.86] tracking-[-0.065em] lg:pt-[min(12svh,7rem)] lg:text-[min(14.6vw,31svh)]">
          {profile.name.split(' ').map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span className={`block pr-[0.06em] ${i ? 'fade-ink' : ''}`} initial={still ? false : { y: '102%' }} animate={show ? { y: 0 } : undefined} transition={{ duration: 1.15, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}>{w}</motion.span>
            </span>
          ))}
        </h1>

        <div ref={face} style={{ transform: 'translate3d(-50%, 0, 0)' }} className="relative left-1/2 z-20 -mt-[9vw] h-[min(104vw,52svh)] w-max [mask-image:linear-gradient(90deg,transparent,#000_13%,#000_87%,transparent)] lg:absolute lg:bottom-0 lg:mt-0 lg:h-[min(61svh,56vw)]">
          <motion.div className="h-full" initial={still ? false : { y: '18%', opacity: 0 }} animate={show ? { y: 0, opacity: 1 } : undefined} transition={{ duration: 1.3, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}><Portrait /></motion.div>
        </div>

        <div className="relative z-30 -mt-10 flex flex-col gap-6 px-5 pb-10 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:flex-row lg:items-end lg:justify-between lg:px-[max(1.25rem,calc(50%-50rem))] lg:pb-10">
          <motion.div {...rise(0.55)} className="pointer-events-auto lg:w-[21rem]">
            <p className="text-[1.375rem] font-bold leading-tight tracking-[-0.025em]">{profile.tagline}</p>
            <p className="mt-3 text-[0.9375rem] font-medium text-ink/70">{profile.title}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#projects" className="btn btn-dark">Explore Projects <ArrowDownRight size={18} aria-hidden="true" /></a>
              <a href="#contact" className="btn btn-line">Contact Me</a>
            </div>
          </motion.div>
          <motion.div {...rise(0.68)} className="pointer-events-auto lg:w-[19rem]">
            <p className="leading-relaxed text-ink/80">{profile.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <CVLink className="btn btn-line"><FileDown size={18} aria-hidden="true" /> Download CV</CVLink>
              {socials.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="grid size-12 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-white"><Icon name={s.name.toLowerCase()} size={18} /></a>)}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
