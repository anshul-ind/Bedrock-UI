import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { auth, ensureAuthReady } from '../../lib/auth.server';
import { avatarDir, getProfile, saveProfile } from '../../lib/profile';

export const prerender = false;

async function userId(request: Request) {
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  return session?.user?.id ?? null;
}

export const GET: APIRoute = async ({ request, url }) => {
  const id = await userId(request);
  if (!id) return new Response(JSON.stringify({ error: 'Sign in required.' }), { status: 401 });
  if (url.searchParams.get('photo') === '1') {
    const profile = getProfile(id);
    if (!profile.photo || !existsSync(profile.photo)) return new Response(null, { status: 404 });
    const bytes = readFileSync(profile.photo);
    return new Response(bytes, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=60' } });
  }
  return new Response(JSON.stringify(getProfile(id)), { headers: { 'Content-Type': 'application/json' } });
};

export const POST: APIRoute = async ({ request }) => {
  const id = await userId(request);
  if (!id) return new Response(JSON.stringify({ error: 'Sign in required.' }), { status: 401 });
  const form = await request.formData();
  const current = getProfile(id);
  const name = String(form.get('name') ?? current.name).slice(0, 80);
  const handle = String(form.get('handle') ?? current.handle).replace(/[^a-z0-9_-]/gi, '').slice(0, 32);
  const links = String(form.get('links') ?? current.links).slice(0, 240);
  let photo = current.photo;
  const file = form.get('photo');
  if (file instanceof File && file.size > 0 && file.size < 2_000_000) {
    mkdirSync(avatarDir, { recursive: true });
    photo = join(avatarDir, `${id}.jpg`);
    writeFileSync(photo, Buffer.from(await file.arrayBuffer()));
  }
  saveProfile(id, { name, handle, links, photo });
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
};
