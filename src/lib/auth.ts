export type AuthResult = { ok: true; redirect?: boolean } | { ok: false; error: string };

async function postAuth<T>(path: string, body: Record<string, unknown>): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  try {
    const response = await fetch(`/api/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body),
    });
    const data = (await response.json().catch(() => ({}))) as T & { message?: string; error?: string };
    if (!response.ok) {
      return { ok: false, error: data.message ?? data.error ?? `Request failed (${response.status}).` };
    }
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error.' };
  }
}

export async function signIn(email: string, password: string): Promise<AuthResult> {
  const res = await postAuth('sign-in/email', { email, password, callbackURL: '/' });
  if (!res.ok) return res;
  return { ok: true };
}

export async function signUp(name: string, email: string, password: string): Promise<AuthResult> {
  const res = await postAuth('sign-up/email', {
    name: name.trim() || email.split('@')[0],
    email,
    password,
    callbackURL: '/',
  });
  if (!res.ok) return res;
  return { ok: true };
}

export async function forgotPassword(_email: string): Promise<AuthResult> {
  return { ok: false, error: 'Password reset email is not configured yet.' };
}

export async function signInWithGoogle(callbackURL = '/'): Promise<AuthResult> {
  const res = await postAuth<{ url?: string; redirect?: boolean }>('sign-in/social', {
    provider: 'google',
    callbackURL,
  });
  if (!res.ok) return res;
  if (res.data.url) {
    window.location.assign(res.data.url);
    return { ok: true, redirect: true };
  }
  return { ok: false, error: 'No Google OAuth redirect URL was returned.' };
}

export async function signOut(): Promise<void> {
  await postAuth('sign-out', {});
}
