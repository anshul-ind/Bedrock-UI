import { useState, type FormEvent } from 'react';
import { forgotPassword, signIn, signInWithGoogle, signUp } from '../../lib/auth';
import styles from './AuthCard.module.css';

type Mode = 'signin' | 'signup' | 'forgot';

const copy: Record<Mode, { title: string; sub: string; action: string }> = {
  signin: { title: 'Sign in', sub: 'Welcome back.', action: 'Sign in' },
  signup: { title: 'Create an account', sub: 'Start with your email.', action: 'Create account' },
  forgot: { title: 'Reset password', sub: 'We will email a reset link.', action: 'Send reset link' },
};

export default function AuthCard({
  mode: initialMode,
  plan,
  callbackURL = '/account',
  notice,
  resetEnabled = false,
  oauthError,
}: {
  mode: Mode;
  plan?: string;
  callbackURL?: string;
  notice?: string;
  resetEnabled?: boolean;
  oauthError?: string;
}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [message, setMessage] = useState(oauthMessage(oauthError));
  const text = copy[mode];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    const name = String(data.get('name') ?? '');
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
    setStatus('loading');
    setMessage('');
    const result =
      mode === 'signin'
        ? await signIn(email, password)
        : mode === 'signup'
          ? await signUp(name, email, password)
          : await forgotPassword(email);
    if (result.ok) {
      window.location.href = mode === 'forgot' ? '/sign-in' : callbackURL;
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
        {notice && mode === 'signin' && <p className={styles.plan}>{notice}</p>}
        {plan && !notice && mode !== 'forgot' && <p className={styles.plan}>Selected plan: {plan}</p>}
        {mode !== 'forgot' && (
          <button className={styles.google} type="button" onClick={google} disabled={status === 'loading'}>
            <GoogleMark /> Continue with Google
          </button>
        )}
        {mode !== 'forgot' && <p className={styles.or}>or with email</p>}
        {mode === 'signup' && (
          <>
            <label className="sr" htmlFor="name">Name</label>
            <input id="name" name="name" autoComplete="name" placeholder="Name (optional)" />
          </>
        )}
        {(mode !== 'forgot' || resetEnabled) && (
          <>
            <label className="sr" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@studio.com" required />
          </>
        )}
        {mode !== 'forgot' && (
          <>
            <label className="sr" htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              placeholder="Password"
              minLength={8}
              required
            />
          </>
        )}
        {mode === 'signup' && <p className={styles.hint}>At least 8 characters.</p>}
        {!(mode === 'forgot' && !resetEnabled) && (
          <button className={styles.submit} type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Please wait…' : text.action}
          </button>
        )}
        {mode === 'signin' && (
          <p className={styles.links}>
            {resetEnabled ? <a href="/forgot-password">Forgot password?</a> : <span />}
            <button type="button" className={styles.textlink} onClick={() => switchMode(setMode, setMessage, setStatus, 'signup')}>
              Create an account
            </button>
          </p>
        )}
        {mode === 'signup' && (
          <p className={styles.links}>
            <span>Already have an account?</span>
            <button type="button" className={styles.textlink} onClick={() => switchMode(setMode, setMessage, setStatus, 'signin')}>
              Sign in
            </button>
          </p>
        )}
        {mode === 'forgot' && !resetEnabled && (
          <p className={styles.note}>Password reset needs a mail sender. It is not set up yet.</p>
        )}
        {mode === 'forgot' && (
          <p className={styles.links}>
            <button type="button" className={styles.textlink} onClick={() => switchMode(setMode, setMessage, setStatus, 'signin')}>
              Back to sign in
            </button>
          </p>
        )}
        <p className={styles.message} role="alert">{message}</p>
        {mode !== 'forgot' && (
          <p className={styles.note}>
            By continuing you agree to the <a href="/terms">Terms</a> and <a href="/privacy">Privacy</a> policy.
          </p>
        )}
      </form>
    </section>
  );
}

function switchMode(
  setMode: (mode: Mode) => void,
  setMessage: (message: string) => void,
  setStatus: (status: 'idle' | 'loading' | 'error') => void,
  next: Mode,
) {
  setMode(next);
  setMessage('');
  setStatus('idle');
}

function oauthMessage(error?: string) {
  if (error === 'account_not_linked') {
    return 'This email already has an account. Sign in with your original method.';
  }
  if (error) return 'Could not sign in with Google.';
  return '';
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.91c1.7-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.8.54-1.84.86-3.05.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.96 10.71A5.4 5.4 0 0 1 3.68 9c0-.59.1-1.17.28-1.71V4.96H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.04l3-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.59C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96L3.96 7.3C4.67 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}
