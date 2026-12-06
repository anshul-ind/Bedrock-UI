import type { APIRoute } from 'astro';
import { auth, ensureAuthReady } from '../../../lib/auth.server';
import { site } from '../../../content/site';

export const prerender = false;

/** Portal session is added with the Dodo client. Until a customer id exists, cancellation is email. */
export const POST: APIRoute = async ({ request }) => {
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) return new Response(JSON.stringify({ error: 'Sign in required.' }), { status: 401 });
  const subject = encodeURIComponent('Cancel my Sutrix UI plan');
  return new Response(JSON.stringify({
    mailto: `mailto:${site.supportEmail}?subject=${subject}`,
    label: 'Email us to cancel',
  }), { headers: { 'Content-Type': 'application/json' } });
};
