import type { ReactNode } from 'react';
import { profile } from '../../data/portfolio.ts';

/** Downloads the PDF in /public. The one-page preview build carries no files, so there it scrolls to the CV section. */
export default function CVLink({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  if (import.meta.env.MODE === 'single') return <a href="#cv" className={className} aria-label={label}>{children}</a>;
  return <a href={profile.cv} download className={className} aria-label={label}>{children}</a>;
}
