import { ArrowUp } from 'lucide-react';
import { navigation, profile, socials } from '../../data/portfolio.ts';

export default function Footer() {
  return (
    <footer data-tone="ink" className="overflow-hidden border-t border-white/15 bg-ink-2 pt-24 text-white lg:pt-36">
      <div className="wrap">
        <p className="fade-light whitespace-nowrap text-center text-[16.5vw] font-extrabold uppercase leading-[0.95] tracking-[-0.065em] lg:text-[min(16vw,17rem)]">Let&apos;s talk</p>
        <ul className="on-ink mt-10 flex flex-wrap justify-center gap-2.5 !bg-transparent">
          {socials.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noreferrer" className="btn btn-line">{s.name}</a></li>)}
          <li><a href={`mailto:${profile.email}`} className="btn btn-line">Email</a></li>
          <li><a href="#contact" className="btn btn-light">Contact me</a></li>
        </ul>
        <nav aria-label="Footer" className="mt-20 border-t border-white/15 pt-5"><ul className="flex flex-wrap justify-center gap-x-7">{navigation.map((n) => <li key={n.id}><a href={`#${n.id}`} className="flex min-h-11 items-center text-[0.9375rem] text-white/75 hover:text-white">{n.label}</a></li>)}</ul></nav>
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 text-[0.9375rem] text-white/75">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p className="max-sm:order-3">{profile.email}</p>
          <a href="#home" className="flex min-h-11 items-center gap-2 font-semibold text-white">Back to top <ArrowUp size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
