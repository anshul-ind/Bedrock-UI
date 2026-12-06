import { useState, type FormEvent } from 'react';
import { forgotPassword, signIn, signInWithGoogle, signUp } from '../../lib/auth';
import styles from './AuthCard.module.css';

type Mode = 'signin' | 'signup' | 'forgot';

const copy: Record<Mode, { title: string; sub: string; action: string }> = {
  signin: { title: 'Sign in', sub: 'Welcome back.', action: 'Sign in' },
  signup: { title: 'Create an account', sub: 'Start with your email.', action: 'Create account' },
  forgot: { title: 'Reset password', sub: 'We will send a reset link when mail is connected.', action: 'Send reset link' },
};

export default function AuthCard({
  mode,
  plan,
  callbackURL = '/',
  notice,
}: {
  mode: Mode;
  plan?: string;
  callbackURL?: string;
  notice?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const text = copy[mode];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    const name = String(data.get('name') ?? '');
    const terms = data.get('terms') === 'on';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setMessage('Enter a valid email.');
      return;
    }
    if (mode !== 'forgot' && password.length < 8) {
      setStatus('error');
      setMessage('Use at least 8 characters.');
      return;
    }
    if (mode === 'signup' && !terms) {
      setStatus('error');
      setMessage('Agree to the terms to continue.');
      return;
    }
    setStatus('loading');
    setMessage('');
    const result =
      mode === 'signin'
        ? await signIn(email, password)
        : mode === 'signup'
          ? await signUp(name, email, password)
          : await forgotPassword(email);
    if (result.ok) {
      window.location.href = '/';
      return;
    }
    setStatus('error');
    setMessage(result.error);
  }

  async function google() {
    setStatus('loading');
    setMessage('');
    const result = await signInWithGoogle(callbackURL);
    if (!result.ok) {
      setStatus('error');
      setMessage(result.error);
    }
  }

  return (
    <section className={styles.wrap}>
      <form className={styles.card} onSubmit={onSubmit} noValidate>
        <h1>{text.title}</h1>
        <p className={styles.sub}>{text.sub}</p>
        {notice && <p className={styles.plan}>{notice}</p>}
        {plan && !notice && <p className={styles.plan}>Selected plan: {plan}</p>}
        {mode !== 'forgot' && (
          <button className={styles.google} type="button" onClick={google} disabled={status === 'loading'}>
            <GoogleMark /> Continue with Google
          </button>
        )}
        {mode === 'signin' && (
          <p className={styles.note}>
            By continuing you agree to the <a href="/terms">Terms</a> and <a href="/privacy">Privacy</a> policy.
          </p>
        )}
        {mode !== 'forgot' && mode !== 'signin' && <p className={styles.or}>or with email</p>}
        {mode === 'signup' && (
          <>
            <label className="sr" htmlFor="name">Name</label>
            <input id="name" name="name" autoComplete="name" placeholder="Name (optional)" />
          </>
        )}
        {mode !== 'signin' && (
          <>
            <label className="sr" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@studio.com" required />
          </>
        )}
        {mode !== 'forgot' && mode !== 'signin' && (
          <>
            <label className="sr" htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} placeholder="Password" required />
          </>
        )}
        {mode === 'signup' && (
          <label className={styles.terms}>
            <input name="terms" type="checkbox" /> I agree to the <a href="/terms">terms</a>
          </label>
        )}
        {mode !== 'signin' && (
          <button className={styles.submit} type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Please wait…' : text.action}
          </button>
        )}
        <p className={styles.message} role="alert">{message}</p>
      </form>
    </section>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#EA4335" d="M9 7.2v3.4h4.7c-.2 1.1-1.6 3.3-4.7 3.3A5.4 5.4 0 1 1 9 3.6c1.5 0 2.5.6 3.1 1.2l2.1-2.1C12.8 1.4 11.1.6 9 .6 4.9.6 1.6 3.9 1.6 8S4.9 15.4 9 15.4c4.2 0 7-3 7-7.2 0-.5 0-.8-.1-1.2H9z" />
    </svg>
  );
}
