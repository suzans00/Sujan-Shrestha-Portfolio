import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLenis } from './SmoothScroll.tsx';

/** Uses the browser's own dialog, which traps focus, closes on Escape and returns focus afterwards. */
export default function Modal({ label, onClose, children, className = '' }: { label: string; onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  useEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    lenis.current?.stop();
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    document.body.style.paddingRight = `${gap}px`;
    const current = lenis.current;
    return () => {
      dialog.close();
      root.style.overflow = '';
      document.body.style.paddingRight = '';
      current?.start();
    };
  }, [lenis]);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-lenis-prevent
      className={`modal ${className}`}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onPointerDown={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="relative">
        <div className="pointer-events-none sticky top-0 z-20 flex h-0 justify-end">
          <button type="button" onClick={onClose} aria-label="Close" className="pointer-events-auto m-4 grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform hover:rotate-90">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
