import type { APIRoute } from 'astro';
import { auth, ensureAuthReady } from '../../lib/auth.server';
import { appBase, dodoClient, missingDodoConfig, productIdFor, type PaidPlan } from '../../lib/dodo';
import { paymentsEnabled } from '../../lib/payments';
import { safeFrom, safePlan } from '../../lib/return-to';
import { rememberCheckout } from '../../lib/billing';

export const prerender = false;

const plans = new Set<PaidPlan>(['monthly', 'yearly', 'lifetime']);

function notConfigured() {
  const missing = missingDodoConfig();
  console.warn(
    missing.length
      ? `[checkout] missing configuration: ${missing.join(', ')}`
      : '[checkout] nothing is missing, so check paymentsEnabled() in lib/payments',
  );
  return Response.json({ error: "Checkout isn't configured." }, { status: 503 });
}

export const POST: APIRoute = async ({ request }) => {
  if (!paymentsEnabled()) return notConfigured();

  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user?.email) {
    return Response.json({ error: 'Sign in required.' }, { status: 401 });
  }
  const body = await request.json().catch(() => null) as { plan?: string; from?: string } | null;
  const plan = safePlan(body?.plan);
  if (!plan || !plans.has(plan)) {
    return Response.json({ error: 'Choose Monthly, Yearly, or Lifetime.' }, { status: 400 });
  }
  const productId = productIdFor(plan);
 if (!productId) return notConfigured();
  const from = safeFrom(body?.from);
  const base = appBase();
  const success = new URL('/account', base);
  success.searchParams.set('checkout', 'success');
  if (from) success.searchParams.set('from', from);
  const cancel = new URL('/pricing', base);
  cancel.searchParams.set('checkout', 'cancelled');
  if (from) cancel.searchParams.set('from', from);

  try {
    const checkout = await dodoClient().checkoutSessions.create({
      product_cart: [{ product_id: productId, quantity: 1 }],
      customer: { email: session.user.email, name: session.user.name || undefined },
      metadata: { userId: session.user.id, plan, ...(from ? { from } : {}) },
      return_url: success.toString(),
      cancel_url: cancel.toString(),
    });
    if (!checkout.checkout_url) {
      return Response.json({ error: 'Checkout did not return a URL.' }, { status: 502 });
    }
    rememberCheckout(checkout.session_id, session.user.id, plan);
    return Response.json({ url: checkout.checkout_url });
 } catch (error) {
  const e = error as {
    status?: number;
    name?: string;
    message?: string;
  };

  console.error('[DODO CHECKOUT ERROR]', {
    status: e.status,
    name: e.name,
    message: e.message,
  });

  return Response.json(
    {
      error: 'Checkout failed.',
      code: e.status ?? 500,
    },
    { status: 502 },
  );
}
};
