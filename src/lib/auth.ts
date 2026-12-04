export type AuthResult = { ok: true } | { ok: false; error: string };

// TODO: plug the auth provider in here. These stubs do not call a network and do not store a session.

export async function signIn(_email: string, _password: string): Promise<AuthResult> {
  return { ok: false, error: 'Sign-in is not connected yet.' };
}

export async function signUp(_name: string, _email: string, _password: string): Promise<AuthResult> {
  return { ok: false, error: 'Account creation is not connected yet.' };
}

export async function forgotPassword(_email: string): Promise<AuthResult> {
  return { ok: false, error: 'Password reset is not connected yet.' };
}

export async function signInWithGoogle(): Promise<AuthResult> {
  return { ok: false, error: 'Google sign-in is not connected yet.' };
}
