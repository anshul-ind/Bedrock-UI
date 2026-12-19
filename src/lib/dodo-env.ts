export type DodoMode = 'test_mode';

export class DodoConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DodoConfigError';
  }
}

const clean = (value: unknown) =>
  String(value ?? '')
    .trim()
    .replace(/^['"]|['"]$/g, '');

function readEnv(name: string): string {
  const fromProcess = process.env[name];
  if (fromProcess !== undefined && fromProcess !== '') return clean(fromProcess);
  const metaEnv = (import.meta as unknown as { env?: Record<string, unknown> }).env;
  return clean(metaEnv?.[name]);
}

export function dodoConfig(): { apiKey: string; environment: DodoMode; webhookKey: string } {
  const apiKey = readEnv('DODO_PAYMENTS_API_KEY');
  const declared = readEnv('DODO_PAYMENTS_ENVIRONMENT');
  const webhookKey = readEnv('DODO_PAYMENTS_WEBHOOK_KEY');

  if (!apiKey) {
    throw new DodoConfigError('DODO_PAYMENTS_API_KEY is not set.');
  }
  if (!apiKey.startsWith('dodo_test_')) {
    throw new DodoConfigError('DODO_PAYMENTS_API_KEY must be a test-mode key starting with "dodo_test_".');
  }
  if (declared && declared !== 'test_mode') {
    throw new DodoConfigError('DODO_PAYMENTS_ENVIRONMENT must be "test_mode" (test mode only).');
  }

  return { apiKey, environment: 'test_mode', webhookKey };
}
