
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import Database from 'better-sqlite3';
import { betterAuth } from 'better-auth';
import { getMigrations } from 'better-auth/db/migration';

const dataDir = join(process.cwd(), 'data');
mkdirSync(dataDir, { recursive: true });

const db = new Database(join(dataDir, 'auth.db'));

const baseURL = (
  import.meta.env.BETTER_AUTH_URL ||
  process.env.BETTER_AUTH_URL ||
  'http://localhost:4321'
).replace(/\/$/, '');

const secret =
  import.meta.env.BETTER_AUTH_SECRET ||
  process.env.BETTER_AUTH_SECRET;

const googleClientId =
  import.meta.env.GOOGLE_CLIENT_ID ||
  process.env.GOOGLE_CLIENT_ID;

const googleClientSecret =
  import.meta.env.GOOGLE_CLIENT_SECRET ||
  process.env.GOOGLE_CLIENT_SECRET;

// Explicitly trust localhost and your current ngrok domain.
const trustedOrigins = [
  baseURL,
  'http://localhost:4321',
  'http://127.0.0.1:4321',
  'https://roving-appraiser-rounding.ngrok-free.dev',
];

export const auth = betterAuth({
  database: db,

  baseURL,
  secret,

  trustedOrigins,

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    requireEmailVerification: false,
  },

  account: {
    accountLinking: {
      enabled: true,
      disableImplicitLinking: true,
    },
  },

  rateLimit: {
    enabled: true,
  },

  onAPIError: {
    errorURL: `${baseURL}/sign-in`,
  },

  socialProviders:
    googleClientId && googleClientSecret
      ? {
          google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
          },
        }
      : undefined,
});

// Ensure Better Auth SQLite tables exist on startup.
const ready = getMigrations(auth.options).then(
  ({ runMigrations }) => runMigrations()
);

export async function ensureAuthReady() {
  await ready;
}

/** Reset mail is off until a sender is configured. */
export function passwordResetConfigured() {
  const env = import.meta.env as Record<string, string | undefined>;

  return Boolean(
    env.RESEND_API_KEY ||
    process.env.RESEND_API_KEY ||
    env.SMTP_HOST ||
    process.env.SMTP_HOST ||
    env.SMTP_URL ||
    process.env.SMTP_URL
  );
}
