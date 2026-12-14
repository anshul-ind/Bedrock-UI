# Dodo Payments Setup & Local Testing

This guide explains how to wire **Bedrock UI** checkout and webhooks to Dodo Payments in **test mode**.

## 1. Create the three products in Dodo (Test Mode)

1. Sign in to the Dodo Payments Dashboard and switch to **Test Mode**.
2. Create three products:
   - **Pro Monthly** (Subscription, monthly billing) -> copy `pdt_...` to `DODO_PRODUCT_ID_MONTHLY`
   - **Pro Yearly** (Subscription, yearly billing) -> copy `pdt_...` to `DODO_PRODUCT_ID_YEARLY`
   - **Pro Lifetime** (One-time payment) -> copy `pdt_...` to `DODO_PRODUCT_ID_LIFETIME`
3. Create an API key in Test Mode -> copy to `DODO_PAYMENTS_API_KEY`.

## 2. Expose localhost with a tunnel & register the webhook

1. Start a tunnel to port `4321`:
   - **Cloudflare Tunnel:** `cloudflared tunnel --url http://localhost:4321`
   - **ngrok:** `ngrok http 4321`
2. In the Dodo Dashboard (Test Mode) -> **Developers -> Webhooks -> Add Endpoint**:
   - **URL:** `https://<your-tunnel-domain>/api/webhooks/dodo`
   - **Events:** select `payment.succeeded`, `payment.failed`, `subscription.active`, `subscription.renewed`, `subscription.on_hold`, `subscription.cancelled`, `subscription.expired`, `subscription.failed`, `refund.succeeded`, `dispute.lost`.
3. Copy the webhook signing secret (`whsec_...`) -> set `DODO_PAYMENTS_WEBHOOK_KEY`.

## 3. Configure `.env.local`

Add these variables to `.env.local` (never commit `.env.local`):

```dotenv
PUBLIC_SITE_URL=http://localhost:4321
PAYMENTS_ENABLED=true
DODO_PAYMENTS_ENVIRONMENT=test_mode
DODO_PAYMENTS_API_KEY=
DODO_PAYMENTS_WEBHOOK_KEY=
DODO_PRODUCT_ID_MONTHLY=
DODO_PRODUCT_ID_YEARLY=
DODO_PRODUCT_ID_LIFETIME=
```

Verify variable presence (without printing values) using:

```bash
npm run check:env
```

Restart the dev server (`npm run dev`) after editing `.env.local`.

## 4. Test checkout in the browser

1. Sign in (or click a plan button on `/pricing` while signed out -> redirects to `/sign-in?next=/pricing&plan=<plan>` and auto-resumes checkout after sign-in).
2. On Dodo's hosted test checkout, use Dodo's documented test card (e.g. `4242 4242 4242 4242`, any future expiry, any 3-digit CVC).
3. After payment, Dodo redirects to `/account?checkout=success&from=<slug>`, which polls `/api/entitlement` every 2s for up to 60s until the webhook activates Pro.
4. Cancelling on Dodo returns to `/pricing?checkout=cancelled` and shows the cancellation banner.
