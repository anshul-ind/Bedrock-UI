import DodoPayments from 'dodopayments';

export type PaidPlan = 'monthly' | 'yearly' | 'lifetime';

const products: Record<PaidPlan, string | undefined> = {
  monthly: process.env.DODO_PRODUCT_MONTHLY,
  yearly: process.env.DODO_PRODUCT_YEARLY,
  lifetime: process.env.DODO_PRODUCT_LIFETIME,
};

export function dodoClient() {
  const environment = process.env.DODO_PAYMENTS_ENVIRONMENT === 'live_mode' ? 'live_mode' : 'test_mode';
  return new DodoPayments({
    bearerToken: process.env.DODO_PAYMENTS_API_KEY,
    environment,
    webhookKey: process.env.DODO_PAYMENTS_WEBHOOK_KEY,
  });
}

export function productIdFor(plan: PaidPlan): string | null {
  const id = products[plan];
  return id && id.startsWith('pdt_') ? id : null;
}

export function appBase() {
  return (process.env.PUBLIC_APP_URL || process.env.BETTER_AUTH_URL || 'http://localhost:4321').replace(/\/$/, '');
}
