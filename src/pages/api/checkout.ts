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
  if (!productId || !process.env.DODO_PAYMENTS_API_KEY) return notConfigured();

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
    // Keep the details in the server log, not in the visitor's browser.
    console.error('[checkout] could not start checkout:', error);
    // While developing, show the real reason under the button. Visitors never see it.
    const reason = error instanceof Error ? error.message : String(error);
    return Response.json(
      { error: import.meta.env.DEV ? `Checkout failed: ${reason}` : 'Could not start checkout. Please try again.' },
      { status: 502 },
    );
  }
};