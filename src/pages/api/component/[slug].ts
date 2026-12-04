import type { APIRoute } from 'astro';
import { catalog } from '../../../content/catalog';
import { filesFor } from '../../../data/handoff';
import { getEntitlement } from '../../../lib/entitlement';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const slug = String(params.slug ?? '').replace(/[^a-z0-9-]/gi, '');
  const item = catalog.find((entry) => entry.slug === slug);
  if (!item || !item.design) {
    return new Response(JSON.stringify({ ok: false }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (item.tier === 'pro' && !getEntitlement()) {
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
