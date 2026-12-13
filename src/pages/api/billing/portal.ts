import type { APIRoute } from 'astro';
import { auth, ensureAuthReady } from '../../../lib/auth.server';
import { site } from '../../../content/site';
import { customerIdFor } from '../../../lib/billing';
import { appBase, dodoClient } from '../../../lib/dodo';
import { paymentsEnabled } from '../../../lib/payments';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!paymentsEnabled()) {
    return Response.json({ error: 'Billing portal is currently paused.' }, { status: 503 });
  }
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) return Response.json({ error: 'Sign in required.' }, { status: 401 });
  const subject = encodeURIComponent('Cancel my Sutrix UI plan');
  const mailto = `mailto:${site.supportEmail}?subject=${subject}`;
  const customerId = customerIdFor(session.user.id);
  if (!customerId || !process.env.DODO_PAYMENTS_API_KEY) {
    return Response.json({ mailto, label: 'Email us to cancel' });
  }
  try {
    const portal = await dodoClient().customers.customerPortal.create(customerId, {
      return_url: `${appBase()}/account`,
    });
    return Response.json({ url: portal.link });
  } catch {
    return Response.json({ mailto, label: 'Email us to cancel' });
  }
};




