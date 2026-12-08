import type { APIRoute } from 'astro';
import { catalog } from '../../../content/catalog';
import { filesFor } from '../../../data/handoff';
import { auth, ensureAuthReady } from '../../../lib/auth.server';
import { entitlementFor } from '../../../lib/billing';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const slug = String(params.slug ?? '').replace(/[^a-z0-9-]/gi, '');
  const item = catalog.find((entry) => entry.slug === slug);
  if (!item || !item.hasCode || !item.design) {
    return Response.json({ ok: false, error: 'Source code not available for this item.' }, { status: 404 });
  }
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) {
    return Response.json({ ok: false, error: 'Sign in required.' }, { status: 401 });
  }
  const ent = entitlementFor(session.user.id);
  if (!ent.pro) {
    return Response.json({ ok: false, error: 'Pro subscription required.' }, { status: 403 });
  }
  const files = filesFor({ ...item.design, pro: false });
  return Response.json({ ok: true, files });
};
