import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/index.ts';

/** Text that slides up from behind an edge, once. */
export function RiseText({ lines, className = '' }: { lines: string[]; className?: string }) {
  const still = useReducedMotion();
  return (
    <motion.span className={`block ${className}`} initial={still ? 'in' : 'out'} whileInView="in" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.09 }}>
      {lines.map((l) => (
        <span key={l} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span className="block" variants={{ out: { y: '105%' }, in: { y: 0, transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] } } }}>{l}</motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export default function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const still = useReducedMotion();
  return (
    <motion.div className={className} initial={still ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
