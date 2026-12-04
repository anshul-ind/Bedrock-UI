import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';

const LOGO = new Set(['image/png', 'image/svg+xml', 'image/webp']);
const SHOT = new Set(['image/png', 'image/jpeg', 'image/webp']);

function fail(field: string, error: string, status = 400) {
  return new Response(JSON.stringify({ ok: false, field, error }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

// TODO: replace the placeholder redirect with Stripe Checkout.
// Supply STRIPE_SECRET_KEY and a price id. Do not store card numbers here.
// Static output drops the request body. Add a server adapter and `export const prerender = false` before this can store files.
export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail('form', 'This upload route needs a server adapter before it can accept files.', 501);
  }
  const brand = String(form.get('brand') ?? '').trim();
  const website = String(form.get('website') ?? '').trim();
  const pitch = String(form.get('pitch') ?? '').trim();
  const email = String(form.get('email') ?? '').trim();
  const start = String(form.get('start') ?? '');
  const months = Number(form.get('months'));
  const logo = form.get('logo');
  const screenshot = form.get('screenshot');

  if (!brand) return fail('brand', 'Add the brand name.');
  if (!/^https?:\/\/\S+$/.test(website)) return fail('website', 'Use a full website URL.');
  if (!pitch || pitch.length > 80) return fail('pitch', 'Keep the pitch to 80 characters.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('email', 'Enter a valid email.');
  if (!/^\d{4}-\d{2}$/.test(start)) return fail('start', 'Choose a start month.');
  if (!Number.isInteger(months) || months < 1 || months > 24) return fail('months', 'Choose between 1 and 24 months.');
  if (!(logo instanceof File) || !LOGO.has(logo.type) || logo.size > 1_000_000) {
    return fail('logo', 'Logo must be a png, svg, or webp under 1 MB.');
  }
  if (!(screenshot instanceof File) || !SHOT.has(screenshot.type) || screenshot.size > 5_000_000) {
    return fail('screenshot', 'Screenshot must be a png, jpg, or webp under 5 MB.');
  }

  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const dir = join(process.cwd(), 'data', 'sponsor-uploads', id);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, logo.name || 'logo'), Buffer.from(await logo.arrayBuffer()));
  await writeFile(join(dir, screenshot.name || 'screenshot'), Buffer.from(await screenshot.arrayBuffer()));
  await writeFile(
    join(dir, 'request.json'),
    JSON.stringify({ brand, website, pitch, email, start, months }, null, 2),
  );

  return new Response(JSON.stringify({ ok: true, checkoutUrl: null }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
