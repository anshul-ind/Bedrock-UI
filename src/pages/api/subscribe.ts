import type { APIRoute } from 'astro';

// TODO: hand the address to the email provider. This stub only checks the shape.
export const POST: APIRoute = async ({ request }) => {
  const body = await request.json().catch(() => null);
  const email = body && typeof body.email === 'string' ? body.email : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({ ok: false, error: 'Enter a valid email.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
