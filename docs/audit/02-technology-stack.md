# 02 — Technology Stack Audit

> **Audit Scope:** Verified inventory of frontend, backend, database, styling, auth, payment, infrastructure, and dependencies.

---

## 1. Frontend

| Layer | Verified Implementation | Notes / Observations |
|---|---|---|
| **Framework** | Astro `7.4.1` (`output: "static"`) | Zero-JS by default; React islands hydrated selectively via `client:load` / `client:visible`. |
| **UI Library** | React `19.3.1` + `react-dom` `19.3.1` via `@astrojs/react` `7.1.0` | Used for interactive islands (`ScrollStory`, `ParallaxGallery`, `SearchPalette`, `AuthCard`, `CtaForm`, `SponsorForm`, `FaqSection`). |
| **Language** | TypeScript (strict) | `tsconfig.json` extends `astro/tsconfigs/strict`. However, `typescript` is not in `package.json` dependencies/devDependencies, so no standalone `tsc` check runs in CI. |
| **Styling** | Vanilla CSS (`src/styles/site.css`, `src/styles/global.css`), CSS Modules (`*.module.css`), scoped `<style>` in `.astro` files | **Duplication:** Two separate design token systems exist (`site.css` for Sutrix UI dark theme vs `global.css` for legacy `designs.here`). No Tailwind CSS is installed despite `design.md` mentioning Tailwind mappings. |
| **Animations & Scroll** | `framer-motion` `14.14.0`, `lenis` `1.3.29`, CSS `@keyframes` | `framer-motion` powers `ScrollStory` and `ParallaxGallery`. `lenis` is only imported in legacy `Base.astro` (unused on the new `Site.astro` / `Landing.astro` pages). |
| **Icons & Fonts** | `reicon` `1.2.5`, `@fontsource-variable/geist`, `geist-mono`, `inter`, `@fontsource/instrument-serif` | `Site.astro` / `Library.astro` / `Catalog.astro` load `Inter Tight` and `Instrument Serif` from Google Fonts CDN, while `Base.astro` loads `@fontsource/*` locally. |
| **State Management** | React local state (`useState`, `useRef`, `useMemo`) + DOM `dataset` / `localStorage` | No global state store (Redux/Zustand/Nano Stores). Component previews mutate `data-theme`, `fontSize`, and `--dh-accent` directly via vanilla DOM scripts in `CatalogDetail.astro`. |
| **Forms & Validation** | Native `FormData` + regex validation (`AuthCard.tsx`, `CtaForm.tsx`, `SponsorForm.tsx`) | No schema validation library (e.g., Zod) or form library (e.g., React Hook Form) is installed. |
| **Routing** | Astro file-based routing (`src/pages/`) | Static SSG routes. `/designs` redirects to `/components`. |
| **Data Fetching** | Build-time static imports (`src/content/*`, `src/data/*`) | Legacy `Base.astro` and `pro.astro` contain client-side `fetch()` calls to `site.apiUrl` (`/counts`, `/stars`), which is an external/unconnected `designs.here` API (`https://api.designs.here` or `http://localhost:8787`). |

### Frontend Architectural Assessment
The Astro + React Islands architecture is **well-suited for a UI component marketplace** because catalog pages, marketing pages, and live HTML/CSS previews ship minimal JavaScript, while complex interactive widgets (`SearchPalette`, `ScrollStory`, `AuthCard`) use React. The main technical debt is the **split between legacy `designs.here` layouts/styles (`Base.astro`, `global.css`) and new Sutrix UI layouts/styles (`Site.astro`, `site.css`)**.

---

## 2. Backend

| Layer | Verified Implementation |
|---|---|
| **Backend Server / Runtime** | **None.** Astro is configured with default `output: "static"` and no server adapter (`@astrojs/node`, `@astrojs/vercel`, `@astrojs/cloudflare`, etc.). |
| **API Routes (`src/pages/api/`)** | 3 stubbed endpoints (`prompt/[slug].ts`, `subscribe.ts`, `sponsor.ts`). Because `output` is `"static"`, Astro executes `GET` at build time and cannot handle runtime `POST` requests or per-user headers/cookies in production. |
| **External API Reference** | `src/data/site.ts` references `PUBLIC_API_URL` (defaulting to `http://localhost:8787` in dev or `https://api.designs.here` in prod), which points to a separate private backend repository (`designs.here-api`) not present in this workspace. |
| **Middleware / Rate Limiting / Logging** | **None.** |
| **File Storage** | `src/pages/api/sponsor.ts` attempts to write uploaded files to local disk (`data/sponsor-uploads/`), which fails on static hosting and is unsuitable for ephemeral containers without object storage. |

---

## 3. Database & ORM

| Layer | Verified Implementation |
|---|---|
| **Database** | **None.** No PostgreSQL, SQLite, MySQL, or MongoDB configuration exists. |
| **ORM / Client** | **None.** No Prisma, Drizzle, Kysely, or raw SQL driver is installed. |
| **Migrations / Seeds** | **None.** All component data is stored statically in TypeScript files (`src/data/designs.ts`, `src/data/backgrounds.ts`, `src/content/components.manifest.ts`) and Markdown (`content/prompts/`). |

---

## 4. Authentication & Payments

| Layer | Verified Implementation |
|---|---|
| **Authentication** | **Not implemented.** `src/lib/auth.ts` exports stub functions (`signIn`, `signUp`, `forgotPassword`, `signInWithGoogle`) that immediately return `{ ok: false, error: '... is not connected yet.' }`. |
| **Entitlements** | **Not implemented.** `src/lib/entitlement.ts` and `CatalogDetail.astro` check `import.meta.env.PUBLIC_PRO_STUB === '1'` (a build-time boolean). |
| **Payments** | **Not implemented.** `src/components/site/PricingSection.astro` links Monthly/Yearly/Lifetime CTAs to `/signin?plan=<id>`. `src/pages/pro.astro` links to `site.apiUrl + '/checkout'`. `src/pages/api/sponsor.ts` has a `TODO` for Stripe Checkout and returns `checkoutUrl: null`. No Dodo Payments SDK or webhook handler exists. |

---

## 5. Infrastructure & DevOps

| Layer | Verified Implementation |
|---|---|
| **Containerization** | `Dockerfile`: Multi-stage build (`node:22-alpine` runs `npm ci && npm run build`, then `caddy:2-alpine` serves `/app/dist` on port 80). |
| **CI/CD** | `.github/workflows/ci.yml` (runs `npm ci` + `npm run build` on PRs) and `.github/workflows/ship.yml` (pushes commit SHA to private `designs-here/platform` repo). |
| **Analytics** | `Base.astro` conditionally loads Databuddy (`cdn.databuddy.cc`) based on `localStorage.getItem('dh-consent')` and `site.analyticsId`. `Site.astro` does not include `Consent.astro` or analytics. |
| **Testing / Quality Tooling** | **None.** No `eslint`, `prettier`, `typescript` (`tsc`), `@astrojs/check`, `vitest`, or `playwright`. |

---

## 6. Dependency Inventory (`designs.here/package.json`)

| Package | Declared | Installed | Purpose | Used In | Needed? | Alternatives / Notes |
|---|---|---|---|---|---|---|
| `astro` | `^7.4.1` | `7.4.1` | Core web framework & SSG | Entire app | Yes | Core framework; requires an SSR adapter (e.g., `@astrojs/node`) for dynamic auth/payments. |
| `@astrojs/react` | `^7.1.0` | `7.1.0` | React island integration | `astro.config.mjs` | Yes | Required for `.tsx` components. |
| `react` | `^19.3.1` | `19.3.1` | UI component library | `src/components/**/*.tsx` | Yes | Compatible with Astro 7. |
| `react-dom` | `^19.3.1` | `19.3.1` | React DOM renderer | Hydrated islands | Yes | Required by `@astrojs/react`. |
| `framer-motion` | `^14.14.0` | `14.14.0` | Scroll & UI animations | `ScrollStory`, `ParallaxGallery` | Yes | Well-integrated; avoid mixing with GSAP (`design.md` rule). |
| `lenis` | `^1.3.29` | `1.3.29` | Smooth wheel scrolling | `Base.astro` only | Legacy only | Unused in `Site.astro`/`Landing.astro`. Remove if `Base.astro` is retired. |
| `reicon` | `^1.2.5` | `1.2.5` | Icon library | Credited in `README.md` for designs | Optional | Used inside design snippets/credits. |
| `@fontsource-variable/geist` | `^5.3.0` | `5.3.0` | Self-hosted Geist font | `Base.astro` | Legacy only | `Site.astro` uses Google Fonts CDN for Inter Tight & Instrument Serif instead. |
| `@fontsource-variable/geist-mono` | `^5.3.0` | `5.3.0` | Self-hosted Geist Mono | `Base.astro` | Legacy only | Same as above. |
| `@fontsource-variable/inter` | `^5.3.0` | `5.3.0` | Self-hosted Inter font | `Base.astro` | Legacy only | Same as above. |
| `@fontsource/instrument-serif` | `^5.3.0` | `5.3.0` | Self-hosted Instrument Serif | `Base.astro` | Partial | Could be used in `Site.astro` to avoid Google Fonts external requests. |
