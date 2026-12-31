import { useState } from 'react';
import { ArrowUpRight, Check, Clock3 } from 'lucide-react';
import type { Project } from '../../data/portfolio.ts';
import { projectImages } from '../../lib/assets.ts';
import CarGame from '../ui/CarGame.tsx';
import Icon from '../ui/Icon.tsx';
import Modal from '../ui/Modal.tsx';

export function RepoLink({ project }: { project: Project }) {
  if (!project.repo) return <span className="inline-flex min-h-12 items-center rounded-full border border-dashed border-ink/35 px-5 text-[0.9375rem] font-medium text-ink/65">No public repository yet</span>;
  return <a href={project.repo} target="_blank" rel="noreferrer" className="btn btn-line"><Icon name="github" size={18} /> Open in GitHub<span className="sr-only">: {project.name}</span></a>;
}

export default function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const [shown, setShown] = useState(0);
  const image = project.images[shown];
  return (
    <Modal label={`${project.name} details`} onClose={onClose}>
      <div className="on-paper !bg-transparent px-5 pb-14 pt-16 sm:px-10 lg:px-16 lg:pt-20">
        <p className="pr-14 font-semibold text-ink/65">{project.category}</p>
        <h2 className={`mt-3 uppercase ${project.name.length > 12 ? 'text-[clamp(2.4rem,7.5vw,6rem)]' : 'text-[clamp(3rem,10vw,8.5rem)]'}`}>{project.name}</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="max-w-2xl text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-snug tracking-[-0.02em]">{project.title}</p>
            <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-ink/75">{project.description}</p>
          </div>
          <div className="flex flex-col items-start gap-5 lg:items-end lg:text-right">
            <p><span className="block text-sm text-ink/60">Status</span><span className="font-semibold">{project.status}</span></p>
            <RepoLink project={project} />
          </div>
        </div>

        {project.playable && <div className="mt-12"><CarGame /></div>}
        {project.id === 'midnight-avenue' && <iframe src="midnight-avenue/index.html" title="Midnight Avenue" allow="autoplay; fullscreen" className="mt-12 h-[75vh] w-full rounded-2xl border-0 bg-ink" />}

        <div className="mt-12">
          <img key={image.file} src={projectImages[image.file]} alt={image.alt} className="max-h-[75vh] w-full rounded-3xl bg-ink object-contain" />
          <div className="mt-3 flex gap-3">
            {project.images.map((im, i) => (
              <button key={im.file} type="button" onClick={() => setShown(i)} aria-pressed={i === shown} aria-label={`Show picture ${i + 1}: ${im.alt}`} className={`w-28 overflow-hidden rounded-xl border-2 transition ${i === shown ? 'border-ink' : 'border-transparent opacity-55 hover:opacity-100'}`}>
                <img src={projectImages[im.file]} alt="" className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="text-3xl">What works today</h3>
            <ul className="mt-6">{project.features.map((f) => <li key={f} className="flex gap-3 border-t border-ink/15 py-3.5"><Check size={20} className="mt-0.5 shrink-0" aria-hidden="true" /> {f}</li>)}</ul>
          </div>
          {project.notBuiltYet.length > 0 && (
            <div>
              <h3 className="text-3xl">Not built yet</h3>
              <ul className="mt-6">{project.notBuiltYet.map((f) => <li key={f} className="flex gap-3 border-t border-ink/15 py-3.5 text-ink/70"><Clock3 size={20} className="mt-0.5 shrink-0" aria-hidden="true" /> {f}</li>)}</ul>
            </div>
          )}
        </div>

        <h3 className="mt-16 text-3xl">How it works</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {project.how.map((h) => <div key={h.title} className="rounded-3xl bg-paper p-6 sm:p-8"><h4 className="text-xl font-bold tracking-[-0.025em]">{h.title}</h4><p className="mt-2.5 leading-relaxed text-ink/75">{h.text}</p></div>)}
        </div>

        <h3 className="mt-16 text-3xl">Technology</h3>
        <ul className="mt-6 flex flex-wrap gap-2">{project.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
      </div>
    </Modal>
  );
}

export function DetailsButton({ project, onOpen, className }: { project: Project; onOpen: (id: string) => void; className: string }) {
  return <button type="button" onClick={() => onOpen(project.id)} className={className}>View Details <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">: {project.name}</span></button>;
}