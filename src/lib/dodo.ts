import DodoPayments from 'dodopayments';

export type PaidPlan = 'monthly' | 'yearly' | 'lifetime';

function env(primary: string, legacy?: string) {
  return process.env[primary] || (legacy ? process.env[legacy] : undefined);
}

const products: Record<PaidPlan, string | undefined> = {
  monthly: env('DODO_PRODUCT_ID_MONTHLY', 'DODO_PRODUCT_MONTHLY'),
  yearly: env('DODO_PRODUCT_ID_YEARLY', 'DODO_PRODUCT_YEARLY'),
  lifetime: env('DODO_PRODUCT_ID_LIFETIME', 'DODO_PRODUCT_LIFETIME'),
};

export function missingDodoConfig() {
  const paymentsFlag = process.env.PAYMENTS_ENABLED ?? import.meta.env.PAYMENTS_ENABLED ?? 'false';
  const required = [
    ['PAYMENTS_ENABLED', String(paymentsFlag).trim().toLowerCase() === 'true' ? 'true' : ''],
    ['DODO_PAYMENTS_ENVIRONMENT', process.env.DODO_PAYMENTS_ENVIRONMENT],
    ['DODO_PAYMENTS_API_KEY', env('DODO_PAYMENTS_API_KEY')],
    ['DODO_PAYMENTS_WEBHOOK_KEY', env('DODO_PAYMENTS_WEBHOOK_KEY')],
    ['DODO_PRODUCT_ID_MONTHLY', products.monthly],
    ['DODO_PRODUCT_ID_YEARLY', products.yearly],
    ['DODO_PRODUCT_ID_LIFETIME', products.lifetime],
    ['PUBLIC_SITE_URL', env('PUBLIC_SITE_URL', 'PUBLIC_APP_URL')],
  ] as const;
  return required.filter(([, value]) => !value).map(([name]) => name);
}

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
  return (env('PUBLIC_SITE_URL', 'PUBLIC_APP_URL') || process.env.BETTER_AUTH_URL || 'http://localhost:4321').replace(/\/$/, '');
}
