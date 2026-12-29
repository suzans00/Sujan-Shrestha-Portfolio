import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { skills } from '../../data/portfolio.ts';
import Icon from '../ui/Icon.tsx';
import { RiseText } from '../ui/Reveal.tsx';

/** Big rows that open in place. Hovering works too, but only on devices with a mouse. */
export default function Skills() {
  const [open, setOpen] = useState(0);
  return (
    <section id="skills" data-tone="ink" aria-labelledby="skills-title" className="on-ink py-24 lg:py-32">
      <div className="wrap">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-20 lg:flex-row lg:items-end">
          <h2 id="skills-title" className="title"><RiseText lines={['Technical', 'skills']} /></h2>
          <p className="max-w-sm text-[1.0625rem] leading-relaxed text-white/70">Under each skill is the project or course where I used it. There are no percentages here.</p>
        </div>
        <ul className="border-b border-white/20">
          {skills.map((group, i) => {
            const on = open === i;
            return (
              <li key={group.name} className="border-t border-white/20">
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`skill-${i}`} onClick={() => setOpen(on ? -1 : i)} className={`flex w-full items-center justify-between gap-4 py-5 text-left text-[clamp(1.7rem,5.2vw,4.25rem)] font-bold uppercase leading-none tracking-[-0.05em] transition-[opacity,padding] duration-500 lg:py-6 ${on ? 'lg:pl-4' : 'opacity-45 hover:opacity-100 lg:hover:pl-4'}`}>
                    {group.name}
                    <span className={`grid size-11 shrink-0 place-items-center rounded-full border border-white/40 transition-transform duration-500 lg:size-14 ${on ? 'rotate-45 bg-white text-ink' : ''}`}><Plus size={22} aria-hidden="true" /></span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={`skill-${i}`} initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }} className="overflow-hidden">
                      <motion.ul className="grid grid-cols-2 gap-2.5 pb-8 pt-1 sm:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(11.5rem,1fr))] lg:pb-10" initial="a" animate="b" transition={{ staggerChildren: 0.05, delayChildren: 0.12 }}>
                        {group.items.map((s) => (
                          <motion.li key={s.name} variants={{ a: { opacity: 0, y: 40, rotateX: -35 }, b: { opacity: 1, y: 0, rotateX: 0 } }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 800 }}
                            className="group flex min-h-44 flex-col justify-between rounded-3xl bg-ink-2 p-5 transition-colors duration-300 hover:bg-white hover:text-ink lg:min-h-56">
                            <Icon name={s.icon} size={36} className="transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                            <div><p className="text-lg font-bold leading-tight tracking-[-0.02em]">{s.name}</p>{s.where && <p className="mt-1.5 text-sm leading-snug opacity-65">{s.where}</p>}</div>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
