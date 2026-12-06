import type { APIRoute } from 'astro';
import { catalog } from '../../../content/catalog';
import { filesFor } from '../../../data/handoff';
import { auth, ensureAuthReady } from '../../../lib/auth.server';
import { entitlementFor } from '../../../lib/billing';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const slug = String(params.slug ?? '').replace(/[^a-z0-9-]/gi, '');
  const item = catalog.find((entry) => entry.slug === slug);
  if (!item || !item.design) {
    return new Response(JSON.stringify({ ok: false }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  const pro = session?.user ? entitlementFor(session.user.id).pro : false;
  if (item.tier === 'pro' && !session?.user) {
    return new Response(JSON.stringify({ ok: false, error: 'Sign in required.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (item.tier === 'pro' && !pro) {
    return new Response(JSON.stringify({ ok: false, error: 'Pro subscription required.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const files = filesFor(item.design);
  return new Response(JSON.stringify({ ok: true, files }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
