export function signInHref(plan: string, from?: string) {
  const next = new URLSearchParams({ next: '/pricing', plan });
  if (from) next.set('from', from);
  return `/sign-in?${next.toString()}`;
}

type CheckoutBody = { url?: string; error?: string };

export function showCheckoutToast(message: string) {
  if (typeof document === 'undefined' || !message) return;
  let toast = document.getElementById('checkout-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'checkout-toast';
    toast.className = 'checkout-toast';
    toast.setAttribute('role', 'alert');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(Number(toast.dataset.timer || '0'));
  toast.dataset.timer = String(
    window.setTimeout(() => {
      if (toast) toast.hidden = true;
    }, 5000),
  );
}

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

export async function triggerCheckoutButton(
  button: HTMLButtonElement,
  plan: string,
  options?: { from?: string; paused?: boolean; onError?: (msg: string) => void },
) {
  if (button.dataset.busy === '1' || button.disabled) return;
  const previousHtml = button.innerHTML;
  button.dataset.busy = '1';
  button.disabled = true;
  button.setAttribute('aria-busy', 'true');
  button.innerHTML = '<span class="checkout-spin" aria-hidden="true"></span><span>Starting checkout…</span>';
  options?.onError?.('');

  const result = await startCheckout(plan, { from: options?.from, paused: options?.paused });
  if ('redirect' in result && result.redirect) {
    location.href = result.redirect;
    return;
  }
  if ('url' in result) {
    location.href = result.url;
    return;
  }

  const msg = result.error || 'Could not start checkout.';
  options?.onError?.(msg);
  showCheckoutToast(msg);
  delete button.dataset.busy;
  button.disabled = false;
  button.removeAttribute('aria-busy');
  button.innerHTML = previousHtml;
}
