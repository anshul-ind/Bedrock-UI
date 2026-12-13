export function signInHref(plan: string, from?: string) {
  const next = new URLSearchParams({ next: '/pricing', plan });
  if (from) next.set('from', from);
  return `/sign-in?${next.toString()}`;
}

type CheckoutBody = { url?: string; error?: string };

export async function startCheckout(
  plan: string,
  options?: { from?: string; paused?: boolean },
): Promise<{ url: string } | { error: string; redirect?: string }> {
  if (options?.paused) return { error: "Checkout isn't configured." };
  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan, from: options?.from || undefined }),
    });
    const body = (await response.json().catch(() => ({}))) as CheckoutBody;
    if (response.status === 401) return { error: body.error || 'Sign in required.', redirect: signInHref(plan, options?.from) };
    if (!response.ok || !body.url) return { error: body.error || 'Could not start checkout.' };
    return { url: body.url };
  } catch {
    return { error: 'Could not start checkout.' };
  }
}
