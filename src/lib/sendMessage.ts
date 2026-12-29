import { profile } from '../data/portfolio.ts';

export interface Message { name: string; email: string; subject: string; message: string }
export type Errors = Partial<Record<keyof Message, string>>;

const web3forms: string | undefined = import.meta.env.VITE_WEB3FORMS_KEY;
const formsubmit: string = import.meta.env.VITE_FORMSUBMIT_ID || profile.email;

export function validate({ name, email, subject, message }: Message): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (subject.trim().length < 3) errors.subject = 'Add a short subject.';
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.';
  return errors;
}

/** Sends through a real email service. Resolves only when that service says it accepted the message. */
export async function sendMessage({ name, email, subject, message }: Message): Promise<void> {
  const [url, body] = web3forms
    ? ['https://api.web3forms.com/submit', { access_key: web3forms, name, email, subject, message, from_name: 'Portfolio' }]
    : [`https://formsubmit.co/ajax/${encodeURIComponent(formsubmit)}`, { name, email, subject, message, _subject: `Portfolio: ${subject}`, _replyto: email, _template: 'table' }];

  let res: Response;
  let data: { success?: boolean | string; message?: string } | null;
  try {
    res = await fetch(url as string, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(20000),
    });
    data = await res.json().catch(() => null);
  } catch {
    throw new Error(navigator.onLine ? 'The email service could not be reached.' : 'You are offline. Reconnect and send again.');
  }
  if (res.ok && String(data?.success) === 'true') return;
  if (/activat|confirm/i.test(data?.message ?? '')) throw new Error('This form is not switched on yet: its owner still has to confirm the activation email.');
  if (res.status === 429) throw new Error('Too many messages were sent just now. Wait a minute and send again.');
  throw new Error('The email service did not accept the message.');
}
