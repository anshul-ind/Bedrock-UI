import type { APIRoute } from 'astro';
import { applyDodoEvent, withEvent } from '../../../lib/billing';
import { dodoClient } from '../../../lib/dodo';

export const prerender = false;

// Not gated by paymentsEnabled(): pausing new sales must not drop renewals,
// cancellations or refunds for people who have already paid.
export const POST: APIRoute = async ({ request }) => {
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
  } catch (error) {
    console.error('[webhook] could not verify:', error);
    return Response.json({ error: 'Bad signature.' }, { status: 400 });
  }
  const type = event.type ?? 'unknown';
  try {
    const result = withEvent(headers['webhook-id'], type, raw, () => {
      applyDodoEvent(type, event.data);
    });
    return Response.json({ ok: true, duplicate: result === 'duplicate' });
  } catch (error) {
    console.error(`[webhook] failed to apply ${type}:`, error);
    return Response.json({ error: 'Webhook failed.' }, { status: 500 });
  }
};