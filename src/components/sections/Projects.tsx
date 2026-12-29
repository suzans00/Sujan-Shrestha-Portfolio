import { lazy, Suspense, useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects } from '../../data/portfolio.ts';
import { hasWebGL, useOnScreen, useReducedMotion } from '../../hooks/index.ts';
import { projectImages } from '../../lib/assets.ts';
import type { RibbonState } from '../three/Ribbon.tsx';
import Reveal, { RiseText } from '../ui/Reveal.tsx';
import { Boundary } from './Hero.tsx';
import ProjectDetails, { DetailsButton, RepoLink } from './ProjectDetails.tsx';

const Ribbon = lazy(() => import('../three/Ribbon.tsx'));
// Each project appears twice, with a different picture, so the ribbon is long enough to loop.
const strip = [0, 1].flatMap((n) => projects.map((p) => projectImages[p.images[n].file]));
const wrap = (i: number) => ((i % projects.length) + projects.length) % projects.length;

function ProjectRibbon({ onOpen }: { onOpen: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const state = useRef<RibbonState>({ target: 0, position: 0, speed: 0 });
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);
  const [three, setThree] = useState(hasWebGL);
  const still = useReducedMotion();
  const visible = useOnScreen(box, '300px');
  const [seen, setSeen] = useState(false);
  useEffect(() => { if (visible) setSeen(true); }, [visible]);
  const fail = useCallback(() => setThree(false), []);

  const go = (to: number) => { state.current.target = to; setActive(wrap(to)); };
  const panel = () => { const b = box.current!.getBoundingClientRect(); return Math.min(b.width * (b.width < b.height * 1.5 ? 0.74 : 0.43), b.height * 0.92) + b.width * 0.012; };

  const down = (e: ReactPointerEvent) => { drag.current = { x: e.clientX, from: state.current.target, moved: false }; };
  const move = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const by = e.clientX - d.x;
    if (!d.moved && Math.abs(by) > 6) { d.moved = true; box.current!.setPointerCapture(e.pointerId); }
    if (d.moved) { state.current.target = d.from - by / panel(); setActive(wrap(Math.round(state.current.target))); }
  };
  const up = (e: ReactPointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved) {
      const by = d.x - e.clientX;
      const near = Math.round(state.current.target);
      go(near === d.from && Math.abs(by) > 50 ? d.from + Math.sign(by) : near);
      return;
    }
    const b = box.current!.getBoundingClientRect();
    const side = Math.round((e.clientX - b.left - b.width / 2) / panel());
    if (side) go(state.current.target + side);
    else onOpen(projects[active].id);
  };

  const project = projects[active];
  return (
    <div role="group" aria-label="Project ribbon" onKeyDown={(e) => { if (e.key === 'ArrowRight') go(Math.round(state.current.target) + 1); if (e.key === 'ArrowLeft') go(Math.round(state.current.target) - 1); }}>
      <div ref={box} data-cursor="Drag" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { drag.current = null; go(Math.round(state.current.target)); }}
        className="relative h-[58vw] max-h-[44rem] min-h-72 cursor-grab touch-pan-y select-none active:cursor-grabbing lg:h-[41vw]">
        {three ? seen && (
          <Boundary onFail={fail}><Suspense fallback={null}><Ribbon images={strip} state={state} still={still} paused={!visible} /></Suspense></Boundary>
        ) : (
          <img src={projectImages[project.images[0].file]} alt="" draggable={false} className="mx-auto h-full w-[min(80%,60rem)] object-contain" />
        )}
      </div>
      <div className="wrap flex items-center justify-between gap-4">
        <button type="button" onClick={() => go(Math.round(state.current.target) - 1)} aria-label="Previous project" className="btn btn-line !w-12 !p-0"><ArrowLeft size={18} aria-hidden="true" /></button>
        <div aria-live="polite" className="min-h-[5.5rem] text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={project.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <p className="text-xl font-bold tracking-[-0.03em]">{project.name}</p>
              <p className="mt-0.5 text-[0.9375rem] text-ink/70">{project.category}</p>
              <p className="mt-1.5 font-mono text-[0.8125rem] text-ink/60">{active + 1} / {projects.length}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" onClick={() => go(Math.round(state.current.target) + 1)} aria-label="Next project" className="btn btn-line !w-12 !p-0"><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  );
}

export default function Projects({ openId, onOpen }: { openId: string | null; onOpen: (id: string | null) => void }) {
  const open = projects.find((p) => p.id === openId);
  return (
    <section id="projects" data-tone="paper" aria-labelledby="projects-title" className="on-paper overflow-clip pt-24 lg:pt-32">
      <div className="wrap"><h2 id="projects-title" className="title"><RiseText lines={['Featured', 'projects']} /></h2></div>
      <div className="mt-6"><ProjectRibbon onOpen={onOpen} /></div>

      <div className="wrap pb-24 pt-16 lg:pb-32 lg:pt-28">
        {projects.map((p) => (
          <Reveal key={p.id}>
            <article className="grid gap-8 border-t border-ink/25 py-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-16">
              <button type="button" onClick={() => onOpen(p.id)} aria-label={`Open ${p.name}`} className="group self-start overflow-hidden rounded-3xl bg-ink lg:sticky lg:top-24">
                <img src={projectImages[p.images[0].file]} alt={p.images[0].alt} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
              </button>
              <div>
                <h3 className="text-[clamp(2.4rem,5.4vw,4.75rem)] uppercase">{p.name}</h3>
                <p className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em]">{p.title}</p>
                <p className="mt-3 max-w-xl leading-relaxed text-ink/75">{p.description}</p>
                <p className="mt-5 text-[0.9375rem]"><span className="text-ink/65">Status:</span> <span className="font-semibold">{p.status}</span></p>
                <ul className="mt-6 grid gap-x-8 text-[0.9375rem] sm:grid-cols-2" aria-label="Key features">{p.features.slice(0, 4).map((f) => <li key={f} className="border-t border-ink/15 py-2.5">{f}</li>)}</ul>
                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">{p.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                <div className="mt-8 flex flex-wrap gap-2.5"><DetailsButton project={p} onOpen={onOpen} className="btn btn-dark" /><RepoLink project={p} /></div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {open && <ProjectDetails key={open.id} project={open} onClose={() => onOpen(null)} />}
    </section>
  );
}
