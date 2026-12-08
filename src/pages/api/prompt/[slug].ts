import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { catalog } from '../../../content/catalog';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const slug = String(params.slug ?? '').replace(/[^a-z0-9-]/gi, '');
  const item = catalog.find((entry) => entry.slug === slug);
  if (!item || !item.hasPrompt) {
    return Response.json({ ok: false, error: 'Prompt not available for this item.' }, { status: 404 });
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
