import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { catalog } from '../../../content/catalog';
import { canAccessPrompt } from '../../../lib/access';
import { auth, ensureAuthReady } from '../../../lib/auth.server';
import { entitlementFor } from '../../../lib/billing';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const slug = String(params.slug ?? '').replace(/[^a-z0-9-]/gi, '');
  const item = catalog.find((entry) => entry.slug === slug);
  if (!item || !item.hasPrompt) {
    return Response.json({ ok: false, error: 'Prompt not available for this item.' }, { status: 404 });
  }
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  const isPro = session?.user ? entitlementFor(session.user.id).pro : false;
  if (!canAccessPrompt(item.tier, isPro)) {
    if (!session?.user) {
      return Response.json({ ok: false, error: 'Sign in required.' }, { status: 401 });
    }
    return Response.json({ ok: false, error: 'Pro subscription required.' }, { status: 403 });
  }
  const candidates = [
    join(process.cwd(), 'public', 'prompts', `${slug}.md`),
    join(process.cwd(), 'content', 'prompts', `${slug}.md`),
  ];
  for (const file of candidates) {
    try {
      const prompt = await readFile(file, 'utf8');
      return Response.json({ ok: true, prompt });
    } catch {}
  }
  return Response.json({ ok: false, error: 'Prompt file not found.' }, { status: 404 });
};
