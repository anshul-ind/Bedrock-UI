
import DodoPayments from 'dodopayments';

export type PaidPlan = 'monthly' | 'yearly' | 'lifetime';

function readEnv(name: string): string {
  const processValue = process.env[name];

  const metaEnv = (import.meta as unknown as {
    env?: Record<string, unknown>;
  }).env;

  const value = processValue || metaEnv?.[name];

  return String(value ?? '')
    .trim()
    .replace(/^['"]|['"]$/g, '');
}

const products: Record<PaidPlan, string | undefined> = {
  monthly:
    readEnv('DODO_PRODUCT_ID_MONTHLY') ||
    readEnv('DODO_PRODUCT_MONTHLY'),

  yearly:
    readEnv('DODO_PRODUCT_ID_YEARLY') ||
    readEnv('DODO_PRODUCT_YEARLY'),

  lifetime:
    readEnv('DODO_PRODUCT_ID_LIFETIME') ||
    readEnv('DODO_PRODUCT_LIFETIME'),
};

export function missingDodoConfig() {
  const required = [
    ['PAYMENTS_ENABLED', readEnv('PAYMENTS_ENABLED') === 'true'],
    ['DODO_PAYMENTS_ENVIRONMENT',
      readEnv('DODO_PAYMENTS_ENVIRONMENT') === 'test_mode'],
    ['DODO_PAYMENTS_API_KEY',
      readEnv('DODO_PAYMENTS_API_KEY')],
    ['DODO_PAYMENTS_WEBHOOK_KEY',
      readEnv('DODO_PAYMENTS_WEBHOOK_KEY')],
    ['DODO_PRODUCT_ID_MONTHLY', products.monthly],
    ['DODO_PRODUCT_ID_YEARLY', products.yearly],
    ['DODO_PRODUCT_ID_LIFETIME', products.lifetime],
    ['PUBLIC_SITE_URL',
      readEnv('PUBLIC_SITE_URL') || readEnv('PUBLIC_APP_URL')],
  ] as const;

  return required
    .filter(([, value]) => !value)
    .map(([name]) => name);
}

export function dodoClient() {
  const apiKey = readEnv('DODO_PAYMENTS_API_KEY');
  const webhookKey = readEnv('DODO_PAYMENTS_WEBHOOK_KEY');
  const environment = readEnv('DODO_PAYMENTS_ENVIRONMENT');

  if (!apiKey) {
    throw new Error('DODO_PAYMENTS_API_KEY is missing.');
  }

  if (!apiKey.startsWith('dodo_test_')) {
    throw new Error('Invalid Test mode API key.');
  }

  if (environment !== 'test_mode') {
    throw new Error('DODO_PAYMENTS_ENVIRONMENT must be test_mode.');
  }

  console.log('[DODO CONFIG]', {
    keyLoaded: true,
    keyPrefix: apiKey.slice(0, 9),
    keyLength: apiKey.length,
    environment,
    webhookLoaded: Boolean(webhookKey),
  });

  return new DodoPayments({
    bearerToken: apiKey,
    environment: 'test_mode',
    webhookKey,
  });
}

export function productIdFor(plan: PaidPlan): string | null {
  const id = products[plan];
  return id && id.startsWith('pdt_') ? id : null;
}

export function appBase() {
  return (
    readEnv('PUBLIC_SITE_URL') ||
    readEnv('PUBLIC_APP_URL') ||
    readEnv('BETTER_AUTH_URL') ||
    'http://localhost:4321'
  ).replace(/\/$/, '');
}
