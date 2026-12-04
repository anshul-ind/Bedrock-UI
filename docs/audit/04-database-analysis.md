# 04 — Database & Data Architecture Analysis

> **Audit Scope:** Analysis of existing data storage, schemas, and readiness for a subscription-based UI Component Marketplace. No tables or schemas were created or modified.

---

## 1. Existing Database & Data Storage

- **Database Technology:** **None.** There is no database server, embedded database, or cloud database client configured in the repository.
- **ORM / Query Builder:** **None.**
- **Migration Strategy:** **None.**
- **Current Data Source:** Static TypeScript modules and local files:
  - `src/data/designs.ts` (6,676 lines): 33 UI components/blocks/emails with inline `html`, `css`, `js`, and `react` strings.
  - `src/data/backgrounds.ts`: 17 WebGL/CSS animated shader backgrounds.
  - `src/content/components.manifest.ts`: 18 Sutrix UI showcase items (metadata + `/media/` poster/video paths).
  - `src/content/catalog.ts`: Combines the above into 68 `CatalogItem` records at build time.
  - `content/prompts/glowcap.md`: Single markdown prompt file on disk.

---

## 2. Readiness Assessment for Planned Marketplace Requirements

Because no database exists, the current repository **cannot** support any dynamic user, subscription, payment, or entitlement features:

| Requirement | Current Support | Gap |
|---|---|---|
| User accounts & profiles | Not Ready | No `users` table, email/password hash, or profile storage. |
| Google OAuth account linking | Not Ready | No `accounts` / `oauth_accounts` table for `provider`, `providerAccountId`, or tokens. |
| Subscription plans | Not Ready | Plans (`monthly`, `yearly`, `lifetime`) are hardcoded in `src/content/pricing.ts`. |
| Payments & payment history | Not Ready | No `payments` or `invoices` table; no Dodo Payments customer/payment IDs stored. |
| Subscription lifecycle | Not Ready | No `subscriptions` table tracking `status`, `currentPeriodStart`, `currentPeriodEnd`, `cancelAtPeriodEnd`. |
| Webhook event tracking | Not Ready | No `webhook_events` table for idempotency (`event_id` unique constraint) and auditability. |
| Component metadata & versioning | Partially Ready (Static) | Metadata exists in TS files, but lacks database-backed versioning, download counts, or dynamic tiering without rebuilds. |
| Premium component access & favorites | Not Ready | Entitlement is a build-time env var (`PUBLIC_PRO_STUB=1`); no user favorites/bookmarks table. |

---

## 3. Recommended Future Database Architecture

When migrating to Astro SSR (`output: 'server'` with `@astrojs/node`), introduce **PostgreSQL** with **Drizzle ORM** (lightweight, TypeScript-native, zero-codegen runtime, ideal for Astro SSR):

### Core Entities & Relationships (Conceptual Schema)

1. **`users`**: `id` (UUID PK), `email` (unique), `name`, `avatar_url`, `email_verified`, `role` (`'user' | 'admin'`), `dodo_customer_id` (unique, nullable), `created_at`, `updated_at`.
2. **`oauth_accounts`** (or managed by Better Auth / Auth.js): `id`, `user_id` (FK → `users.id` ON DELETE CASCADE), `provider` (`'google'`), `provider_account_id`, `access_token`, `refresh_token`, `expires_at`, unique index on `(provider, provider_account_id)`.
3. **`sessions`**: `id` (PK), `user_id` (FK → `users.id` ON DELETE CASCADE), `token_hash` (unique), `expires_at`, `ip_address`, `user_agent`.
4. **`plans`**: `id` (`'pro_monthly' | 'pro_yearly' | 'pro_lifetime'`), `name`, `billing_interval` (`'month' | 'year' | 'one_time'`), `dodo_product_id` (unique), `price_cents`, `currency`, `is_active`.
5. **`subscriptions`**: `id` (PK), `user_id` (FK → `users.id`), `plan_id` (FK → `plans.id`), `dodo_subscription_id` (unique), `status` (`'active' | 'past_due' | 'canceled' | 'expired' | 'trialing'`), `current_period_start`, `current_period_end`, `cancel_at_period_end`, `canceled_at`, `created_at`, `updated_at`. Index on `(user_id, status)`.
6. **`payments`**: `id` (PK), `user_id` (FK → `users.id`), `subscription_id` (FK → `subscriptions.id`, nullable), `dodo_payment_id` (unique), `amount_cents`, `currency`, `status` (`'succeeded' | 'failed' | 'refunded'`), `created_at`.
7. **`webhook_events`**: `id` (PK), `provider` (`'dodo'`), `event_id` (unique — enforces idempotency), `event_type`, `payload_json`, `status` (`'processed' | 'failed'`), `processed_at`, `created_at`.
8. **`components` & `component_versions`** (optional hybrid: keep live preview code in repo/CDN, store metadata/tier/prompts/assets in DB or private storage): `id`, `slug` (unique), `name`, `category`, `kind`, `tier` (`'free' | 'premium'`), `version`, `prompt_content` / `source_bundle_key`.
9. **`user_favorites`**: `user_id` (FK → `users.id`), `component_slug`, `created_at`, composite PK `(user_id, component_slug)`.

> **Key Integrity Rules:** Always wrap webhook state transitions (e.g., recording `webhook_events` + updating `subscriptions` + inserting `payments`) in a **database transaction** so duplicate or out-of-order webhooks never corrupt user entitlements.
