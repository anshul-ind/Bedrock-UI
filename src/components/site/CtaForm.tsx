import { useState, type FormEvent } from 'react';
import { site } from '../../content/site';
import styles from './CtaForm.module.css';

export default function CtaForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setMessage('Enter a valid email.');
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const body = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !body.ok) {
        setStatus('error');
        setMessage(body.error ?? 'Could not subscribe.');
        return;
      }
      setStatus('ok');
      setMessage('You are on the list.');
      event.currentTarget.reset();
    } catch {
      setStatus('error');
      setMessage('Could not subscribe.');
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <label className="sr" htmlFor="cta-email">
        Email
      </label>
      <input id="cta-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" required />
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Subscribing…' : 'Subscribe newsletter'}
      </button>
      <p role="status" aria-live="polite">
        {message || site.cta.fine}
      </p>
    </form>
  );
}
