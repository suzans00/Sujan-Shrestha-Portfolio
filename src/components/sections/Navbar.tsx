import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileDown } from 'lucide-react';
import { navigation, profile, socials } from '../../data/portfolio.ts';
import CVLink from '../ui/CVLink.tsx';
import Icon from '../ui/Icon.tsx';
import { useLenis } from '../ui/SmoothScroll.tsx';

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [light, setLight] = useState(true); // the bar sits over a pale section
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last.current) > 6) { setHidden(y > last.current && y > 200); last.current = y; }
      let id = 'home';
      let pale = true;
      for (const el of document.querySelectorAll<HTMLElement>('[data-tone]')) {
        const top = el.getBoundingClientRect().top;
        if (top <= 44) pale = el.dataset.tone === 'paper';
        if (top <= window.innerHeight * 0.4 && el.id && navigation.some((n) => n.id === el.id)) id = el.id;
      }
      setLight(pale);
      setActive(id);
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const wide = window.matchMedia('(min-width: 1024px)');
    const widen = () => setOpen(false);
    const current = lenis.current;
    current?.stop();
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', key);
    wide.addEventListener('change', widen);
    return () => {
      current?.start();
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', key);
      wide.removeEventListener('change', widen);
    };
  }, [open, lenis]);

  const dark = open || !light;
  const glass = dark ? 'border-white/15 bg-white/[0.07]' : 'border-ink/10 bg-white/55';
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[transform,color] duration-500 focus-within:translate-y-0 ${hidden && !open ? '-translate-y-full' : ''} ${dark ? 'text-white' : 'text-ink'}`}>
        <div aria-hidden="true" className={`absolute inset-x-0 top-0 -z-10 h-28 transition-opacity duration-500 [mask-image:linear-gradient(#000_45%,transparent)] ${dark ? 'bg-ink' : 'bg-paper'} ${active === 'home' || open ? 'opacity-0' : 'opacity-90'}`} />
        <nav aria-label="Main" className="mx-auto flex h-20 w-[min(100%-2.5rem,100rem)] items-center justify-between gap-4">
          <a href="#home" onClick={() => setOpen(false)} aria-label={`${profile.name}, home`} className="flex min-h-11 items-center text-lg font-extrabold tracking-tight lg:w-40">{profile.logo}<span aria-hidden="true">.</span></a>
          <ul className={`hidden items-center rounded-full border p-1 backdrop-blur-xl lg:flex ${glass}`}>
            {navigation.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? 'location' : undefined} className={`relative flex min-h-10 items-center rounded-full px-4 text-[0.875rem] font-semibold transition-opacity ${active === n.id ? '' : 'opacity-65 hover:opacity-100'}`}>
                  {active === n.id && <motion.span layoutId="nav" transition={{ type: 'spring', stiffness: 380, damping: 34 }} className={`absolute inset-0 rounded-full ${dark ? 'bg-white/15' : 'bg-white shadow-[0_2px_12px_rgb(11_12_19/0.12)]'}`} />}
                  <span className="relative">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-end gap-2 lg:w-40">
            <div className={`flex items-center rounded-full border p-1 backdrop-blur-xl ${glass}`}>
              <a href={socials[0].url} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full transition-opacity hover:opacity-60"><Icon name="github" size={18} /></a>
              <CVLink label="Download CV" className="grid size-10 place-items-center rounded-full transition-opacity hover:opacity-60"><FileDown size={18} aria-hidden="true" /></CVLink>
            </div>
            <button type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className={`grid size-12 place-items-center rounded-full border backdrop-blur-xl lg:hidden ${glass}`}>
              <span aria-hidden="true" className="relative block h-2 w-5">
                <motion.span className="absolute inset-x-0 top-0 h-0.5 bg-current" animate={open ? { y: 3, rotate: 45 } : { y: 0, rotate: 0 }} />
                <motion.span className="absolute inset-x-0 top-1.5 h-0.5 bg-current" animate={open ? { y: -3, rotate: -45 } : { y: 0, rotate: 0 }} />
              </span>
            </button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" data-lenis-prevent className="fixed inset-0 z-40 overflow-y-auto bg-ink px-5 pb-10 pt-24 lg:hidden" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}>
            <ul>
              {navigation.map((n, i) => (
                <li key={n.id} className="overflow-hidden border-b border-white/12">
                  <motion.a href={`#${n.id}`} onClick={() => setOpen(false)} aria-current={active === n.id ? 'location' : undefined} className={`block py-2.5 text-[clamp(1.9rem,9vw,3rem)] font-bold tracking-[-0.04em] ${active === n.id ? '' : 'text-white/60'}`} initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>{n.label}</motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
