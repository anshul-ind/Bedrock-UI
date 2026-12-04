# 05 — Security, Code Quality & Maintainability Audit

> **Audit Scope:** Static security review, code quality assessment, and non-destructive build/check results.

---

## 1. Security Findings

| Severity | Finding | Location | Impact & Recommended Mitigation |
|---|---|---|---|
| **Critical** | **Build-Time Entitlement Bypass Risk (`PUBLIC_PRO_STUB`)** | `src/lib/entitlement.ts`, `src/pages/api/prompt/[slug].ts`, `src/components/catalog/CatalogDetail.astro` | `PUBLIC_PRO_STUB` is a `PUBLIC_` prefixed build-time env var. If accidentally set to `'1'` in a build, **all** visitors receive Pro entitlements and static prompt JSONs. **Mitigation:** Remove `PUBLIC_PRO_STUB` entirely when implementing server-side session checks; never prefix entitlement flags with `PUBLIC_`. |
| **High** | **No Authentication, Session, or Route Protection** | `src/lib/auth.ts`, `src/pages/signin.astro`, `src/pages/api/*` | Auth is completely stubbed; `/api/sponsor` and `/api/subscribe` have no auth, CSRF tokens, or rate limiting. **Mitigation:** Implement server-side sessions (`HttpOnly`, `Secure`, `SameSite=Lax` cookies), CSRF protection, and rate limiting once SSR is enabled. |
| **High** | **Unsanitized `set:html` Rendering of Design Snippets** | `src/components/Stage.astro` (L24, L27), `src/layouts/Base.astro` (L156, L177) | `Stage.astro` injects `design.html` via `set:html` and `Base.astro`/`Catalog.astro` inject `designCode.js` via `<script is:inline>`. Currently safe only because `designs.ts` is static repo data, **but** if component code ever becomes user/DB-editable, this is an immediate Stored XSS vector. **Mitigation:** Keep live previews isolated in sandboxed `<iframe sandbox="allow-scripts">` or strictly admin-curated/sanitized before DB storage. |
| **High** | **SVG Upload XSS & Path Traversal Risk in Sponsor Stub** | `src/pages/api/sponsor.ts` (L5, L40, L50) | Allows `image/svg+xml` uploads and uses `logo.name` directly in `join(dir, logo.name)` without `basename()` sanitization. SVG files can contain `<script>` tags, and unsanitized filenames risk path traversal. **Mitigation:** Strip paths (`path.basename` + UUID filenames), rasterize or sanitize SVGs, and upload to isolated object storage (S3/R2) with `Content-Disposition: attachment` or a separate media domain. |
| **Medium** | **Missing Security Headers & CSP in `Dockerfile` / Caddy** | `designs.here/Dockerfile` (L14) | Caddy config serves static files without `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, or `Referrer-Policy`. **Mitigation:** Add security headers in Caddyfile / Astro SSR middleware. |
| **Medium** | **IP / Licensing Provenance Warning** | `docs/branding-hits.md`, `src/data/designs.ts` | `docs/branding-hits.md` explicitly warns: *"The whole of `src/data/designs.ts` and `src/data/backgrounds.ts` reads as copied template source. Do not redistribute it until the licence is confirmed."* **Mitigation:** Audit and resolve licensing/copyright before commercial launch. |
| **Low** | **Hardcoded External Analytics ID & Legacy API URLs** | `src/data/site.ts` (L17, L36), `src/layouts/Base.astro` | `analyticsId` (`d4711a65-d525-436e-afad-f2bea9096b2a`) and `api.designs.here` belong to the upstream `designs.here` project. **Mitigation:** Replace with Sutrix UI's own env-configured analytics or remove legacy `Base.astro` references. |
| **Informational** | **No `.env` or Secrets Committed** | Repository-wide | Verified no `.env` files or API secrets are committed in `designs.here/`. `.gitignore` properly ignores `.env` and `.env.*`. |

---

## 2. Non-Destructive Check Results

Ran inside `c:\Sutrix-UI\designs.here` (Node `v22.23.1`, npm `10.9.8`):

| Check | Status | Details |
|---|---|---|
| **Production Build (`npm run build`)** | **Passed** (with `ASTRO_TELEMETRY_DISABLED=1`) | Built **133 static pages** in 5.04s (`output: "static"`). Note: First run without `ASTRO_TELEMETRY_DISABLED=1` failed with sandbox `EPERM` on `AppData\Roaming\astro\Config`. |
| **Build Warnings** | **2 Warnings** | `[WARN] [router] No API Route handler exists for the method "GET" for the route "/api/sponsor"` and `"/api/subscribe"` (expected because static output cannot execute `POST` routes at runtime). |
| **Typecheck (`tsc` / `astro check`)** | **Not Available** | Neither `typescript` nor `@astrojs/check` is installed in `package.json` / `node_modules/.bin`. |
| **Lint / Format (ESLint / Prettier)** | **Not Available** | No ESLint or Prettier config or packages exist. |
| **Automated Tests** | **Not Available** | No test runner (`vitest`, `jest`, `playwright`) or test files exist. |

---

## 3. Code Quality, Duplication & Maintainability

1. **Dual Design Systems & Dead/Legacy Code:**
   - Two parallel UI systems coexist: legacy `designs.here` (`Base.astro`, `global.css`, `Nav.astro`, `Footer.astro`, `pro.astro`, `designs/*`, `lenis`) vs. new **Sutrix UI** (`Site.astro`, `Landing.astro`, `Library.astro`, `Catalog.astro`, `site.css`, `config/site.ts`).
   - `src/pages/index.astro` contains ~215 lines of commented-out legacy homepage code.
2. **Data Architecture Limitations:**
   - `src/data/designs.ts` is a **6,676-line monolithic file** mixing HTML, CSS, JS, and React strings. Editing or scaling this to hundreds of premium components will degrade DX and build times.
   - 18 Sutrix items in `src/content/components.manifest.ts` have posters/videos only and **no source code** (`"The library ships a poster and a short video, not a source file"` in `catalog.ts` L84), and all 18 are marked `tier: 'free' // CONFIRM`.
3. **Type Safety:**
   - `tsconfig.json` extends `astro/tsconfigs/strict`, which is good, and only 1 explicit `as any` was found (`src/pages/pro.astro` L203 for `window.databuddy`).
   - However, inline `<script>` blocks in `CatalogDetail.astro`, `CatalogIndex.astro`, and `Base.astro` are untyped vanilla JS.
4. **Stray Root Lockfile:**
   - `c:\Sutrix-UI\package-lock.json` (88 bytes, empty `"packages": {}`) sits outside `designs.here/` and should be removed during cleanup.
