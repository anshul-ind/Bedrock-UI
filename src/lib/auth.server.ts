import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import Database from 'better-sqlite3';
import { betterAuth } from 'better-auth';
import { getMigrations } from 'better-auth/db/migration';

const dataDir = join(process.cwd(), 'data');
mkdirSync(dataDir, { recursive: true });

const db = new Database(join(dataDir, 'auth.db'));

const baseURL = import.meta.env.BETTER_AUTH_URL || process.env.BETTER_AUTH_URL || 'http://localhost:4321';
const secret = import.meta.env.BETTER_AUTH_SECRET || process.env.BETTER_AUTH_SECRET;
const googleClientId = import.meta.env.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = import.meta.env.GOOGLE_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET;

export const auth = betterAuth({
  database: db,
  baseURL,
  secret,
  trustedOrigins: [baseURL, 'http://localhost:4321', 'http://127.0.0.1:4321'],
  emailAndPassword: {
    enabled: true,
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

// Ensure Better Auth SQLite tables (user, session, account, verification) exist on startup.
const ready = getMigrations(auth.options).then(({ runMigrations }) => runMigrations());
export async function ensureAuthReady() {
  await ready;
}
