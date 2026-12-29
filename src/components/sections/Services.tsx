import { ArrowUpRight } from 'lucide-react';
import { projects, services } from '../../data/portfolio.ts';
import { RiseText } from '../ui/Reveal.tsx';

/** Cards stick and pile up while scrolling. */
export default function Services({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  return (
    <section id="services" data-tone="paper" aria-labelledby="services-title" className="on-paper pb-24 pt-24 lg:pb-32 lg:pt-32">
      <div className="wrap">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <h2 id="services-title" className="title"><RiseText lines={['Services']} /></h2>
          <p className="max-w-sm text-[1.0625rem] leading-relaxed text-ink/75">Kinds of work I have practised through coursework and projects.</p>
        </div>
        <ul className="space-y-4">
          {services.map((s, i) => {
            const project = projects.find((p) => p.id === s.project);
            return (
              <li key={s.title} className="group sticky flex min-h-[19rem] flex-col justify-between rounded-[1.75rem] border border-white/12 bg-ink p-6 text-white shadow-[0_-18px_50px_-24px_rgb(11_12_19/0.7)] transition-colors duration-500 hover:bg-[#1c1f2b] sm:p-9 lg:min-h-[21rem] lg:p-12" style={{ top: `calc(5.5rem + ${i * 0.7}rem)` }}>
                <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
                  <h3 className="max-w-[16ch] text-[clamp(1.9rem,4.6vw,4rem)] uppercase transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">{s.title}</h3>
                  <p className="text-[1.0625rem] leading-relaxed text-white/75 lg:pt-2">{s.text}</p>
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5">
                  <p className="text-[0.9375rem] text-white/75">{s.tools}</p>
                  {project ? <button type="button" onClick={() => onOpenProject(project.id)} className="flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline">See it in {project.name} <ArrowUpRight size={18} aria-hidden="true" /></button> : <a href="#contact" className="flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline">Ask about this <ArrowUpRight size={18} aria-hidden="true" /></a>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
