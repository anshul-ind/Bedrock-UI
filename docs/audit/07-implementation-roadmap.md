# 07 — Phased Implementation Roadmap

> **Note:** Complexity is rated qualitatively (`Low`, `Medium`, `High`) based on verified repository size and gaps. No arbitrary time estimates are invented.

---

## Phase 0: Existing Architecture Cleanup & Tooling
- **Objectives:** Establish type safety, code quality gates, and unify the codebase around Sutrix UI before adding backend complexity.
- **Tasks:**
  1. Remove stray root `c:\Sutrix-UI\package-lock.json`.
  2. Install `typescript`, `@astrojs/check`, `eslint`, `prettier`, and `vitest` in `designs.here/package.json`; add `typecheck`, `lint`, `test` scripts to `ci.yml`.
  3. Audit and resolve IP/licensing provenance of `src/data/designs.ts` and `src/data/backgrounds.ts` (per `docs/branding-hits.md`).
  4. Consolidate layouts onto `Site.astro`/`Catalog.astro`, remove commented-out legacy code in `src/pages/index.astro`, and retire unused `Base.astro`/`global.css`/`lenis` if no longer needed.
  5. Install `@astrojs/node` and configure `output: 'server'` (with `prerender = true` on static marketing pages).
- **Dependencies:** None.
- **Estimated Complexity:** Medium.
- **Risks:** Breaking legacy `/pro` or `/designs/*` redirects during layout consolidation.
- **Acceptance Criteria:** `npm run build`, `astro check`, and `eslint` pass in CI with Astro running in SSR mode.

---

## Phase 1: Database & User Management
- **Objectives:** Stand up PostgreSQL + Drizzle ORM with migrations and core user/entitlement schema.
- **Tasks:**
  1. Provision PostgreSQL (local Docker Compose for dev, managed Postgres for prod).
  2. Configure Drizzle ORM (`drizzle.config.ts`) and create schema for `users`, `oauth_accounts`, `sessions`, `plans`, `subscriptions`, `payments`, `webhook_events`, and `user_favorites`.
  3. Create initial SQL migrations and a seed script for `plans` (Free, Monthly, Yearly, Lifetime).
- **Dependencies:** Phase 0 (SSR enabled).
- **Estimated Complexity:** Medium.
- **Risks:** Schema design mismatches with Better Auth or Dodo Payments webhook fields.
- **Acceptance Criteria:** Migrations run cleanly; seed script populates plans idempotently.

---

## Phase 2: Authentication (Google OAuth + Email)
- **Objectives:** Replace `src/lib/auth.ts` stubs with production authentication and session management.
- **Tasks:**
  1. Integrate Better Auth with Drizzle PostgreSQL adapter and Google OAuth credentials.
  2. Configure secure `HttpOnly`, `Secure`, `SameSite=Lax` session cookies and Astro `middleware.ts` (`Astro.locals.user`, `Astro.locals.session`).
  3. Wire `AuthCard.tsx` (`/signin`, `/signup`, `/forgot-password`) and header `Nav.astro` (Sign in / Account menu / Sign out).
  4. Support Google OAuth account linking by verified email.
- **Dependencies:** Phase 1.
- **Estimated Complexity:** Medium.
- **Risks:** OAuth redirect URI misconfiguration across dev/staging/prod; email verification / password reset delivery requires transactional email provider (e.g., Resend).
- **Acceptance Criteria:** Users can sign in with Google or email/password, persist sessions across reloads, and sign out.

---

## Phase 3: Dodo Payments Integration
- **Objectives:** Enable secure hosted checkout and verified webhook ingestion.
- **Tasks:**
  1. Create products/prices in Dodo Payments for Pro Monthly, Pro Yearly (and Lifetime if retained).
  2. Implement `POST /api/checkout` (authenticated): creates Dodo Payments checkout session with `userId` + `planId` metadata and returns `checkoutUrl`.
  3. Implement `POST /api/webhooks/dodo`: read raw body, verify Dodo webhook signature, check/insert `webhook_events.event_id` for idempotency inside a DB transaction.
  4. Wire `PricingSection.astro` CTAs to initiate checkout (or redirect to `/signin?plan=...` then auto-continue to checkout).
- **Dependencies:** Phase 1, Phase 2.
- **Estimated Complexity:** High.
- **Risks:** Webhook signature verification errors, race conditions between checkout return URL and async webhook arrival.
- **Acceptance Criteria:** Test-mode checkout completes, webhook verifies signature, and duplicate webhook deliveries are safely ignored.

---

## Phase 4: Subscription Lifecycle Management
- **Objectives:** Handle renewals, cancellations, expirations, failed payments, and billing portal access.
- **Tasks:**
  1. Map Dodo webhook events (`subscription.active`, `subscription.renewed`, `subscription.cancelled`, `subscription.expired`, `payment.succeeded`, `payment.failed`) to `subscriptions` and `payments` table updates.
  2. Build `/account` dashboard showing current plan, renewal/expiry date, payment history, and Dodo Customer Portal link.
  3. Implement graceful handling of `past_due` / `canceled` (access remains until `current_period_end`).
- **Dependencies:** Phase 3.
- **Estimated Complexity:** Medium.
- **Risks:** Out-of-order webhook events overwriting newer subscription states.
- **Acceptance Criteria:** Subscription state accurately reflects renewals, cancellations, and failed payments in `/account`.

---

## Phase 5: Premium Component Access Control
- **Objectives:** Enforce server-side entitlement checks for all premium components, prompts, and downloads.
- **Tasks:**
  1. Remove `PUBLIC_PRO_STUB` from `entitlement.ts`, `CatalogDetail.astro`, and `/api/prompt/[slug].ts`.
  2. Move premium component source code, prompts (`content/prompts/*.md`), and downloadable ZIPs out of `public/` and `designs.ts` into private server storage (DB or private R2/S3).
  3. Implement `requireActiveSubscription(user)` service and gate `/api/prompt/[slug]`, `/api/components/[slug]/source`, and `/api/components/[slug]/download`.
  4. Add rate limiting on authenticated source/prompt endpoints (e.g., to enforce fair-use limits if applicable).
- **Dependencies:** Phase 2, Phase 4.
- **Estimated Complexity:** Medium–High.
- **Risks:** Accidentally leaking premium source code in `catalogue.json` or SSR HTML props.
- **Acceptance Criteria:** Unauthenticated/free users receive `401`/`403` on premium endpoints; active subscribers can copy prompts, view code, and download bundles.

---

## Phase 6: Component Marketplace Features
- **Objectives:** Deliver full marketplace UX on top of the verified catalog and entitlement system.
- **Tasks:**
  1. Refactor monolithic `src/data/designs.ts` into modular per-component directories/files with versioning metadata.
  2. Supply actual source code for the 18 Sutrix showcase items in `components.manifest.ts` and assign accurate `free` / `premium` tiers.
  3. Implement user favorites (`/api/favorites`), copy-to-clipboard for React/HTML/Prompt, downloadable ZIP bundles, and full-text/tag search.
  4. Replace `CtaForm.tsx` (`/api/subscribe`) and `SponsorForm.tsx` (`/api/sponsor`) stubs with real email provider + object storage + Dodo checkout.
- **Dependencies:** Phase 5.
- **Estimated Complexity:** High.
- **Risks:** Sandboxed preview security if component HTML/JS grows complex; consider `iframe` isolation for untrusted or complex previews.
- **Acceptance Criteria:** Users can browse, filter, favorite, preview, copy, and download free and premium components seamlessly.

---

## Phase 7: Testing & Production Deployment
- **Objectives:** Verify security, reliability, and production readiness.
- **Tasks:**
  1. Write unit/integration tests (`vitest`) for entitlement logic, webhook signature verification, and idempotency.
  2. Write E2E tests (`playwright`) for sign-in, catalog browsing, gated prompt access, and checkout flow.
  3. Update `Dockerfile` for Node 22 SSR runtime, configure Caddy/Cloudflare security headers (CSP, HSTS), structured logging, and Sentry error tracking.
  4. Perform pre-launch security and load verification.
- **Dependencies:** Phases 0–6.
- **Estimated Complexity:** Medium.
- **Risks:** Missing env vars or webhook secret rotation issues in production.
- **Acceptance Criteria:** All unit/E2E tests pass in CI; production SSR container deploys with health checks, TLS, and monitoring active.
