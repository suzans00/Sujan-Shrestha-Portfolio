import { useRef, useState } from 'react';
import { FileDown, Maximize2 } from 'lucide-react';
import page from '../../assets/cv-preview.webp';
import { profile } from '../../data/portfolio.ts';
import { useHover, useReducedMotion } from '../../hooks/index.ts';
import Modal from '../ui/Modal.tsx';
import Reveal, { RiseText } from '../ui/Reveal.tsx';

const single = import.meta.env.MODE === 'single';

export default function Resume() {
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLButtonElement>(null);
  const tilt = useHover() && !useReducedMotion();
  return (
    <section id="cv" data-tone="paper" aria-labelledby="cv-title" className="on-paper overflow-clip border-t border-ink/20 py-24 lg:py-32">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="cv-title" className="title"><RiseText lines={['My CV']} /></h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/75">One page with my education, skills, projects and training. It is plain text in a single column, so recruiting software can read it.</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {single ? <p className="rounded-2xl border border-ink/25 px-5 py-3 text-[0.9375rem]">This preview cannot download files. On the live site this button saves the PDF.</p> : <a href={profile.cv} download className="btn btn-dark"><FileDown size={18} aria-hidden="true" /> Download CV</a>}
            <button type="button" onClick={() => setOpen(true)} className="btn btn-line"><Maximize2 size={17} aria-hidden="true" /> Read it here</button>
          </div>
        </div>
        <Reveal className="[perspective:1400px]">
          <button ref={sheet} type="button" onClick={() => setOpen(true)} aria-label="Open the CV preview"
            onPointerMove={(e) => { if (!tilt) return; const b = e.currentTarget.getBoundingClientRect(); sheet.current!.style.transform = `rotateY(${((e.clientX - b.left) / b.width - 0.5) * 16}deg) rotateX(${(0.5 - (e.clientY - b.top) / b.height) * 12}deg)`; }}
            onPointerLeave={() => { sheet.current!.style.transform = ''; }}
            className="mx-auto block w-full max-w-[33rem] overflow-hidden rounded-lg bg-white shadow-[0_50px_90px_-40px_rgb(11_12_19/0.55)] transition-transform duration-300 ease-out lg:rotate-2">
            <img src={page} alt={`CV of ${profile.name}`} width={1075} height={1521} loading="lazy" className="h-auto w-full" />
          </button>
        </Reveal>
      </div>
      {open && <Modal label="CV preview" onClose={() => setOpen(false)} className="!w-[min(100%,58rem)]"><img src={page} alt={`CV of ${profile.name}`} className="w-full bg-white" /></Modal>}
    </section>
  );
}
