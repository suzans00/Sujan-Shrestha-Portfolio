import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, CircleAlert, CircleCheck, Copy, LoaderCircle, Send } from 'lucide-react';
import { contact, profile, socials } from '../../data/portfolio.ts';
import { sendMessage, validate, type Errors, type Message } from '../../lib/sendMessage.ts';
import Reveal, { RiseText } from '../ui/Reveal.tsx';

const empty: Message = { name: '', email: '', subject: '', message: '' };
const fields: { id: keyof Message; label: string; type?: string; auto: string; half?: boolean }[] = [
  { id: 'name', label: 'Full name', auto: 'name', half: true },
  { id: 'email', label: 'Email', type: 'email', auto: 'email', half: true },
  { id: 'subject', label: 'Subject', auto: 'off' },
  { id: 'message', label: 'Message', auto: 'off' },
];
type Status = { kind: 'idle' | 'sending' } | { kind: 'sent'; name: string } | { kind: 'failed'; text: string };

function CopyButton({ value, what }: { value: string; what: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setState('done'); } catch { setState('failed'); }
    setTimeout(() => setState('idle'), 2500);
  };
  return <button type="button" onClick={copy} aria-label={`Copy ${what}`} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink">{state === 'done' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}<span role="status" className="sr-only">{state === 'done' ? 'Copied' : state === 'failed' ? 'Could not copy' : ''}</span></button>;
}

function Form() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);

  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const key = e.target.name as keyof Message;
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    if (errors[key]) setErrors({ ...errors, [key]: validate(next)[key] });
    if (status.kind === 'sent') setStatus({ kind: 'idle' });
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.kind === 'sending') return;
    const found = validate(values);
    setErrors(found);
    const first = fields.find((f) => found[f.id]);
    if (first) { setStatus({ kind: 'idle' }); form.current!.querySelector<HTMLElement>(`#${first.id}`)!.focus(); return; }
    if (trap.current!.value) return; // filled in only by bots
    setStatus({ kind: 'sending' });
    try {
      await sendMessage(values);
      setStatus({ kind: 'sent', name: values.name.trim().split(' ')[0] });
      setValues(empty);
    } catch (error) {
      setStatus({ kind: 'failed', text: error instanceof Error ? error.message : 'Something went wrong.' });
    }
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="relative">
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        {fields.map((f) => {
          const shared = { id: f.id, name: f.id, value: values[f.id], onChange: change, autoComplete: f.auto, 'aria-required': true, 'aria-invalid': Boolean(errors[f.id]), 'aria-describedby': errors[f.id] ? `${f.id}-error` : undefined };
          return (
            <div key={f.id} className={f.half ? '' : 'sm:col-span-2'}>
              <label htmlFor={f.id} className="block text-[0.9375rem] font-semibold text-white/75">{f.label}</label>
              {f.id === 'message' ? <textarea {...shared} rows={4} maxLength={4000} className="field resize-y" /> : <input {...shared} type={f.type ?? 'text'} maxLength={160} className="field" />}
              {errors[f.id] && <p id={`${f.id}-error`} className="mt-2 text-sm text-[#ffb0b0]">{errors[f.id]}</p>}
            </div>
          );
        })}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty<input ref={trap} name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" disabled={status.kind === 'sending'} className="btn btn-light mt-10">{status.kind === 'sending' ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}{status.kind === 'sending' ? 'Sending' : 'Send message'}</button>
      <div aria-live="polite">
        {status.kind === 'sent' && <p className="mt-6 flex gap-3 rounded-2xl bg-white p-4 text-ink"><CircleCheck size={20} className="mt-0.5 shrink-0" aria-hidden="true" /> Message sent. Thank you, {status.name}. I&apos;ll reply to the email address you gave.</p>}
        {status.kind === 'failed' && <div className="mt-6 flex gap-3 rounded-2xl border border-[#ff8f8f]/60 p-4"><CircleAlert size={20} className="mt-0.5 shrink-0 text-[#ffb0b0]" aria-hidden="true" /><p><strong className="font-bold">Message not sent.</strong> {status.text} Your text is still in the form. You can also email {profile.email}.</p></div>}
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" data-tone="ink" aria-labelledby="contact-title" className="on-ink py-24 lg:py-36">
      <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 id="contact-title" className="text-[clamp(2.4rem,5vw,4.75rem)]"><RiseText lines={[contact.heading]} /></h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">{contact.text}</p>
          <dl className="mt-12 border-b border-white/20">
            <div className="flex items-center justify-between gap-4 border-t border-white/20 py-5"><div className="min-w-0"><dt className="text-sm text-white/65">Email</dt><dd><a href={`mailto:${profile.email}`} className="text-[clamp(1rem,1.7vw,1.35rem)] font-semibold tracking-[-0.02em] underline-offset-4 hover:underline">{profile.email}</a></dd></div><CopyButton value={profile.email} what="email address" /></div>
            <div className="flex items-center justify-between gap-4 border-t border-white/20 py-5"><div><dt className="text-sm text-white/65">Phone</dt><dd><a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-[clamp(1rem,1.7vw,1.35rem)] font-semibold tracking-[-0.02em] underline-offset-4 hover:underline">{profile.phone}</a></dd></div><CopyButton value={profile.phone} what="phone number" /></div>
            {socials.map((s) => <div key={s.name} className="border-t border-white/20 py-5"><dt className="text-sm text-white/65">{s.name}</dt><dd><a href={s.url} target="_blank" rel="noreferrer" className="text-[clamp(1rem,1.7vw,1.35rem)] font-semibold tracking-[-0.02em] underline-offset-4 hover:underline">{s.handle}</a></dd></div>)}
          </dl>
        </div>
        <Reveal><Form /></Reveal>
      </div>
    </section>
  );
}
