import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';

export function getStaticPaths() {
  return [{ params: { slug: 'glowcap' } }];
}

// TODO: replace PUBLIC_PRO_STUB with a real session check.
// Supply an auth provider, a payment provider, and the prompt files.
// Static hosting cannot run this check per visitor. The adapter that would is @astrojs/node.
// It is not installed. This handler runs at build time and returns 403 unless the stub flag is on.
export const GET: APIRoute = async ({ params }) => {
  if (import.meta.env.PUBLIC_PRO_STUB !== '1') {
    return new Response(JSON.stringify({ ok: false }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  try {
    const prompt = await readFile(join(process.cwd(), 'content', 'prompts', `${params.slug}.md`), 'utf8');
    return new Response(JSON.stringify({ ok: true, prompt }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
