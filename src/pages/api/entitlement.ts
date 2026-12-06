import type { APIRoute } from 'astro';
import { auth, ensureAuthReady } from '../../lib/auth.server';
import { entitlementFor } from '../../lib/billing';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) return Response.json({ pro: false }, { status: 401 });
  return Response.json(entitlementFor(session.user.id));
};
