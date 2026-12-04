# 06 — Future Architecture Recommendation

> **Guideline:** Reuse the existing **Astro 7 + React 19** frontend foundation rather than rewriting in another framework (e.g., Next.js), while upgrading Astro from static-only (`output: "static"`) to **hybrid/server SSR** (`output: "server"` with `@astrojs/node`) backed by **PostgreSQL + Drizzle ORM**, **Better Auth** (or Auth.js), and **Dodo Payments**.

---

## 1. Recommended Target Architecture

```mermaid
flowchart TB
    Client["User Browser (Astro SSR + React Islands)"] --> Proxy["Reverse Proxy (Caddy / Cloudflare)"]
    Proxy --> AstroSSR["Astro 7 SSR Server (@astrojs/node)"]
    AstroSSR --> Auth["Auth Layer (Better Auth + Google OAuth)"]
    AstroSSR --> Entitlement["Entitlement Service (Server-Side Gate)"]
    AstroSSR --> Checkout["Dodo Payments API Client"]
    Dodo["Dodo Payments Hosted Checkout & Webhooks"] -->|POST /api/webhooks/dodo| AstroSSR
    Auth --> PG[("PostgreSQL + Drizzle ORM")]
    Entitlement --> PG
    AstroSSR --> ObjectStore["Private Object Storage (R2 / S3) for Pro Bundles & Prompts"]
```

---

## 2. Layer-by-Layer Recommendations

### A. Frontend & Runtime (Astro SSR + React Islands)
- **Retain:** Astro `7.4.1`, React `19.3.1`, `framer-motion`, `site.css` dark design tokens, `CatalogIndex` / `CatalogDetail` / `SearchPalette`.
- **Improve:** Consolidate onto the Sutrix UI layouts (`Site.astro`, `Catalog.astro`) and retire legacy `Base.astro` / `global.css` / `pro.astro` / `lenis` once legal/content pages are migrated. Self-host `Inter Tight` and `Instrument Serif` via `@fontsource` to eliminate Google Fonts external requests.
- **Add:** `@astrojs/node` adapter with `output: 'server'` (keeping marketing/catalog index pages prerendered via `export const prerender = true` where appropriate, while auth, checkout, account, and `/api/*` run dynamically on the server).
- **Avoid:** Rewriting the app in Next.js or Remix—Astro's island architecture already delivers optimal performance for a component showcase.

### B. Authentication (Google OAuth + Email/Password)
- **Recommended Choice:** **Better Auth** (TypeScript-first, first-class Astro + Drizzle ORM + PostgreSQL support, built-in Google OAuth, email/password with secure scrypt/argon2 hashing, session cookies, and account linking).
  - *Alternative:* **Auth.js (`@auth/core` / `auth-astro`)**—also viable, though Better Auth has cleaner TypeScript ergonomics for Astro + Drizzle and native email/password + OAuth account linking out of the box.
  - *Avoid:* Custom OAuth/JWT implementation (unnecessary security risk for PKCE, state validation, token rotation, and session revocation).
- **Integration:** Wire `src/components/site/AuthCard.tsx` and `src/lib/auth.ts` to Better Auth endpoints (`/api/auth/*`). Use `HttpOnly`, `Secure`, `SameSite=Lax` session cookies.

### C. Database & Data Architecture
- **Add:** **PostgreSQL** + **Drizzle ORM** (`drizzle-orm` + `drizzle-kit`).
- **Why:** Provides ACID transactions for Dodo Payments webhook idempotency, relational integrity for `users` ↔ `oauth_accounts` ↔ `subscriptions` ↔ `payments`, and zero-boilerplate TypeScript types.
- **Component Source Separation:** Keep public/free component previews in `src/data/` (or a structured per-component folder), but move **premium source code, ZIP bundles, and AI prompts** into **private server-side storage** (encrypted DB or private S3/R2 bucket) so they are **never** bundled into client JS or static `dist/`.

### D. Payments & Subscriptions (Dodo Payments)
- **Responsibility Split:**
  - **Dodo Payments owns:** Hosted checkout UI, PCI compliance, payment method collection, recurring billing retries, dunning emails, tax/VAT handling, and customer portal/receipts.
  - **Sutrix UI Backend owns:** Creating checkout sessions (`POST /api/checkout`) with `userId` metadata, verifying webhook signatures (`POST /api/webhooks/dodo`), enforcing idempotency via `webhook_events.event_id`, maintaining local `subscriptions` & `payments` tables, and gating `/api/components/[slug]/source`, `/api/prompt/[slug]`, and `/api/components/[slug]/download`.
- **Plans Supported:** Free (`$0`), Pro Monthly (`$29/mo`), Pro Yearly (`$108/yr`), and optional Pro Lifetime (`$239` one-time, matching `src/content/pricing.ts`).

### E. Infrastructure & DevOps
- **Add:** `typescript`, `@astrojs/check`, `eslint`, `prettier`, and `vitest` + `playwright` to `package.json` and `.github/workflows/ci.yml`.
- **Deployment:** Update `Dockerfile` from static `caddy:2-alpine` to a Node 22 SSR runtime (`node ./dist/server/entry.mjs`) behind Caddy/Cloudflare TLS, with managed PostgreSQL and S3/R2 object storage.
- **Monitoring:** Add structured server logging (e.g., `pino`) and error tracking (e.g., Sentry) before production launch.
