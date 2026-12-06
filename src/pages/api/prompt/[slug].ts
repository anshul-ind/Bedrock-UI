import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { agentText, catalog } from '../../../content/catalog';
import { auth, ensureAuthReady } from '../../../lib/auth.server';
import { entitlementFor } from '../../../lib/billing';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) {
    return new Response(JSON.stringify({ ok: false, error: 'Sign in required.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (!entitlementFor(session.user.id).pro) {
    return new Response(JSON.stringify({ ok: false, error: 'Pro subscription required.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const slug = String(params.slug ?? '').replace(/[^a-z0-9-]/gi, '');
  try {
    const prompt = await readFile(join(process.cwd(), 'content', 'prompts', `${slug}.md`), 'utf8');
    return new Response(JSON.stringify({ ok: true, prompt }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    const item = catalog.find((entry) => entry.slug === slug);
    if (!item) {
      return new Response(JSON.stringify({ ok: false }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ ok: true, prompt: agentText(item) }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
