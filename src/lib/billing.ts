import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import Database from 'better-sqlite3';
import { productIdFor, type PaidPlan } from './dodo';

const dataDir = join(process.cwd(), 'data');
mkdirSync(dataDir, { recursive: true });
const db = new Database(join(dataDir, 'auth.db'));
db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS payment_events (
    event_id TEXT PRIMARY KEY,
    event_type TEXT NOT NULL,
    payload TEXT NOT NULL,
    processed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    plan TEXT NOT NULL,
    status TEXT NOT NULL,
    period_end TEXT,
    provider_customer_id TEXT,
    provider_subscription_id TEXT,
    provider_payment_id TEXT,
    lifetime INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS billing_customers (
    user_id TEXT PRIMARY KEY,
    provider_customer_id TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS pending_checkouts (
    checkout_id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    plan TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

type Apply = () => void;

export function withEvent(eventId: string, eventType: string, payload: string, apply: Apply): 'duplicate' | 'ok' {
  const run = db.transaction(() => {
    const existing = db.prepare('SELECT event_id FROM payment_events WHERE event_id = ?').get(eventId);
    if (existing) return 'duplicate' as const;
    apply();
    db.prepare(
      'INSERT INTO payment_events (event_id, event_type, payload, processed, created_at) VALUES (?, ?, ?, 1, ?)',
    ).run(eventId, eventType, payload, new Date().toISOString());
    return 'ok' as const;
  });
  return run();
}

export function rememberCheckout(checkoutId: string, userId: string, plan: PaidPlan) {
  db.prepare(`
    INSERT INTO pending_checkouts (checkout_id, user_id, plan, created_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(checkout_id) DO UPDATE SET user_id = excluded.user_id, plan = excluded.plan
  `).run(checkoutId, userId, plan, new Date().toISOString());
}

function checkoutOwner(checkoutId: string | null) {
  if (!checkoutId) return null;
  const row = db.prepare('SELECT user_id, plan FROM pending_checkouts WHERE checkout_id = ?').get(checkoutId) as { user_id: string; plan: PaidPlan } | undefined;
  return row ?? null;
}

function rememberCustomer(userId: string | null, customerId: string | null) {
  if (!userId || !customerId) return;
  db.prepare(`
    INSERT INTO billing_customers (user_id, provider_customer_id) VALUES (?, ?)
    ON CONFLICT(user_id) DO UPDATE SET provider_customer_id = excluded.provider_customer_id
  `).run(userId, customerId);
}

function planFromProduct(productId: string | null): PaidPlan | null {
  if (!productId) return null;
  if (productId === productIdFor('monthly')) return 'monthly';
  if (productId === productIdFor('yearly')) return 'yearly';
  if (productId === productIdFor('lifetime')) return 'lifetime';
  return null;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
}

function text(value: unknown): string | null {
  return typeof value === 'string' && value ? value : null;
}

function userIdByEmail(email: string | null): string | null {
  if (!email) return null;
  try {
    const row = db.prepare('SELECT id FROM user WHERE lower(email) = lower(?) LIMIT 1').get(email) as { id: string } | undefined;
    return row?.id ?? null;
  } catch {
    return null;
  }
}

export function applyDodoEvent(type: string, data: unknown) {
  const row = asRecord(data);
  const metadata = asRecord(row.metadata);
  const customer = asRecord(row.customer);
  const checkoutId = text(row.checkout_session_id);
  const pending = checkoutOwner(checkoutId);
  const userId = text(metadata.userId) ?? pending?.user_id ?? userIdByEmail(text(customer.email));
  const customerId = text(customer.customer_id);
  const planMeta = text(metadata.plan);
  const plan = planMeta === 'monthly' || planMeta === 'yearly' || planMeta === 'lifetime' ? planMeta : pending?.plan ?? planFromProduct(text(row.product_id));
  rememberCustomer(userId, customerId);
  const now = new Date().toISOString();

  if (type === 'subscription.active' || type === 'subscription.renewed') {
    if (!userId || !plan || plan === 'lifetime') return;
    const periodEnd = text(row.next_billing_date);
    const subscriptionId = text(row.subscription_id);
    const updated = db.prepare(`
    UPDATE subscriptions
      SET user_id = ?, status = 'active', period_end = ?, provider_customer_id = ?, plan = ?, updated_at = ?
      WHERE provider_subscription_id = ?
    `).run(userId, periodEnd, customerId, plan, now, subscriptionId);
    if (updated.changes === 0) {
      db.prepare(`
        INSERT INTO subscriptions (user_id, plan, status, period_end, provider_customer_id, provider_subscription_id, lifetime, updated_at)
        VALUES (?, ?, 'active', ?, ?, ?, 0, ?)
      `).run(userId, plan, periodEnd, customerId, subscriptionId, now);
    }
    return;
  }

  if (type === 'subscription.on_hold' || type === 'subscription.cancelled' || type === 'subscription.failed') {
    db.prepare(`
      UPDATE subscriptions
      SET status = ?, period_end = COALESCE(?, period_end), updated_at = ?
      WHERE provider_subscription_id = ?
    `).run(type === 'subscription.cancelled' ? 'cancelled' : 'on_hold', text(row.next_billing_date), now, text(row.subscription_id));
    return;
  }

  if (type === 'payment.failed') {
    const subscriptionId = text(row.subscription_id) ?? (Array.isArray(row.subscription_ids) ? text(row.subscription_ids[0]) : null);
    if (subscriptionId) {
      db.prepare(`UPDATE subscriptions SET status = 'on_hold', updated_at = ? WHERE provider_subscription_id = ?`).run(now, subscriptionId);
    }
    return;
  }

  if (type === 'subscription.expired') {
    db.prepare(`
      UPDATE subscriptions SET status = 'expired', updated_at = ? WHERE provider_subscription_id = ?
    `).run(now, text(row.subscription_id));
    return;
  }

  if (type === 'payment.succeeded') {
    const cart = Array.isArray(row.product_cart) ? row.product_cart : [];
    const productId = text(asRecord(cart[0]).product_id) ?? text(row.product_id);
    const paidPlan = plan ?? planFromProduct(productId);
    if (!userId || !paidPlan) return;
    const paymentId = text(row.payment_id);
    const subscriptionIds = Array.isArray(row.subscription_ids) ? row.subscription_ids : [];
    if (paidPlan !== 'lifetime' && subscriptionIds.length) {
      const period = asRecord(Array.isArray(row.service_periods) ? row.service_periods[0] : null);
      const subscriptionId = text(subscriptionIds[0]);
      const periodEnd = text(period.ends_at);
      if (subscriptionId) {
        const updated = db.prepare(`
          UPDATE subscriptions
          SET user_id = ?, plan = ?, status = 'active', period_end = ?, provider_customer_id = ?, updated_at = ?
          WHERE provider_subscription_id = ?
        `).run(userId, paidPlan, periodEnd, customerId, now, subscriptionId);
        if (updated.changes === 0) {
          db.prepare(`
            INSERT INTO subscriptions (user_id, plan, status, period_end, provider_customer_id, provider_subscription_id, lifetime, updated_at)
            VALUES (?, ?, 'active', ?, ?, ?, 0, ?)
          `).run(userId, paidPlan, periodEnd, customerId, subscriptionId, now);
        }
      }
    } else if (paidPlan === 'lifetime') {
      const existing = paymentId
        ? db.prepare('SELECT id FROM subscriptions WHERE provider_payment_id = ?').get(paymentId)
        : undefined;
      if (!existing) {
      db.prepare(`
        INSERT INTO subscriptions (user_id, plan, status, period_end, provider_customer_id, provider_payment_id, lifetime, updated_at)
        VALUES (?, 'lifetime', 'active', NULL, ?, ?, 1, ?)
      `).run(userId, customerId, paymentId, now);
      }
    }
    if (checkoutId) db.prepare('DELETE FROM pending_checkouts WHERE checkout_id = ?').run(checkoutId);
    return;
  }

  if (type === 'refund.succeeded' || type === 'dispute.lost') {
    // A partial refund keeps the purchase.
    if (type === 'refund.succeeded' && row.is_partial === true) return;
    // Revoke only the purchase that was paid back, never the customer's other purchases.
    const paymentId = text(row.payment_id);
    if (paymentId) {
      db.prepare(`UPDATE subscriptions SET status = 'revoked', updated_at = ? WHERE provider_payment_id = ? AND lifetime = 1`).run(now, paymentId);
    }
  }
}

export type Entitlement = {
  pro: boolean;
  plan?: PaidPlan;
  lifetime?: boolean;
  renewsOn?: string | null;
};

export function entitlementFor(userId: string): Entitlement {
  const rows = db.prepare(`
    SELECT plan, status, period_end, lifetime FROM subscriptions WHERE user_id = ?
  `).all(userId) as { plan: PaidPlan; status: string; period_end: string | null; lifetime: number }[];
  const now = Date.now();
  let current: Entitlement = { pro: false };
  for (const row of rows) {
    if (row.status === 'revoked' || row.status === 'expired') continue;
    if (row.lifetime && row.status === 'active') {
      return { pro: true, plan: 'lifetime', lifetime: true, renewsOn: null };
    }
    if (row.status === 'active' || row.status === 'on_hold' || row.status === 'cancelled') {
      if (!row.period_end || Date.parse(row.period_end) > now) {
        current = { pro: true, plan: row.plan, lifetime: false, renewsOn: row.period_end };
      }
    }
  }
  return current;
}

export function customerIdFor(userId: string): string | null {
  const row = db.prepare('SELECT provider_customer_id FROM billing_customers WHERE user_id = ?').get(userId) as { provider_customer_id: string } | undefined;
  return row?.provider_customer_id ?? null;
}