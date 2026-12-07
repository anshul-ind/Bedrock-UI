import type { APIRoute } from 'astro';
import { applyDodoEvent, withEvent } from '../../../lib/billing';
import { dodoClient } from '../../../lib/dodo';
import { paymentsEnabled } from '../../../lib/payments';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!paymentsEnabled()) {
    return Response.json({ error: 'Payments are currently paused.' }, { status: 503 });
  }
  const raw = await request.text();
  const headers = {
    'webhook-id': request.headers.get('webhook-id') ?? '',
    'webhook-signature': request.headers.get('webhook-signature') ?? '',
    'webhook-timestamp': request.headers.get('webhook-timestamp') ?? '',
  };
  if (!headers['webhook-id'] || !headers['webhook-signature'] || !headers['webhook-timestamp']) {
    return Response.json({ error: 'Missing webhook signature.' }, { status: 400 });
  }
  let event: { type?: string; data?: unknown };
  try {
    event = dodoClient().webhooks.unwrap(raw, { headers });
  } catch {
    return Response.json({ error: 'Bad signature.' }, { status: 400 });
  }
  const type = event.type ?? 'unknown';
  try {
    const result = withEvent(headers['webhook-id'], type, raw, () => {
      applyDodoEvent(type, event.data);
    });
    return Response.json({ ok: true, duplicate: result === 'duplicate' });
  } catch {
    return Response.json({ error: 'Webhook failed.' }, { status: 500 });
  }
};
