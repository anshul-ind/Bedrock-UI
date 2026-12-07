import type { APIRoute } from 'astro';
import { auth, ensureAuthReady } from '../../lib/auth.server';
import { appBase, dodoClient, productIdFor, type PaidPlan } from '../../lib/dodo';
import { paymentsEnabled } from '../../lib/payments';
import { safeFrom, safePlan } from '../../lib/return-to';

export const prerender = false;

const plans = new Set<PaidPlan>(['monthly', 'yearly', 'lifetime']);

export const POST: APIRoute = async ({ request }) => {
  if (!paymentsEnabled()) {
    return Response.json({ error: 'Payments are currently paused.' }, { status: 503 });
  }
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
  if (!productId || !process.env.DODO_PAYMENTS_API_KEY) {
    return Response.json({ error: 'Checkout is not configured.' }, { status: 503 });
  }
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
    return Response.json({ url: checkout.checkout_url });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not start checkout.';
    return Response.json({ error: message }, { status: 502 });
  }
};
