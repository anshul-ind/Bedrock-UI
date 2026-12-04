# 03 — System Architecture & Data Flow

> **Audit Scope:** Current runtime and build-time architecture of `c:\Sutrix-UI\designs.here`, traced from actual source files.

---

## 1. Architectural Pattern

The repository currently implements a **Static Site Generation (SSG) Monolith** with **Islands Architecture** (Astro + React):
- All HTML pages, catalog listings, and JSON/XML feeds (`catalogue.json`, `sitemap.xml`) are pre-rendered at build time (`npm run build` → `dist/`).
- Interactive UI sections (`ScrollStory`, `ParallaxGallery`, `SearchPalette`, `AuthCard`, `CtaForm`, `SponsorForm`, `FaqSection`) hydrate on the client as isolated React islands.
- **No runtime backend server exists in this repository.** Any dynamic behavior (auth, checkout, prompt delivery, form submission) either stubs out in-memory or points to an external URL (`PUBLIC_API_URL`) not present in this repo.

---

## 2. High-Level System Architecture (Current State)

```mermaid
flowchart LR
    User["User Browser"] --> Caddy["Caddy 2 Static Server (dist/)"]
    Caddy --> HTML["Pre-rendered Astro HTML/CSS"]
    Caddy --> React["Hydrated React Islands"]
    React -. "Stubbed calls" .-> Stubs["src/lib/auth.ts & /api/* (No-op in SSG)"]
    HTML -. "Legacy Base.astro only" .-> ExtAPI["External API (api.designs.here - Not in repo)"]
    Build["Build Time (astro build)"] --> Data["TS Data Files (designs.ts, backgrounds.ts, catalog.ts)"]
    Build --> Caddy
```

---

## 3. Application Lifecycle & Request Flow

1. **Build Time (`astro build`):**
   - `src/content/catalog.ts` aggregates `designs.ts` (33 designs), `backgrounds.ts` (17 shaders), and `components.manifest.ts` (18 Sutrix items) into 68 catalog items.
   - Dynamic routes (`components/[slug].astro`, `backgrounds/[slug].astro`, `designs/[slug].astro`) call `getStaticPaths()` to pre-render all 133 static pages into `dist/`.
   - `src/pages/api/prompt/[slug].ts` runs `GET` at build time for `glowcap` only; unless `PUBLIC_PRO_STUB=1`, it bakes a static `403` JSON response.
2. **Client Page Load & Rendering:**
   - Caddy serves static HTML + CSS + media (`/media/*.mp4`, `/media/posters/*.jpg`).
   - Astro hydrates React islands (`client:load` for `Nav` search & `ScrollStory`; `client:visible` for `ParallaxGallery`).
   - Vanilla inline scripts handle scroll-state nav morphing, `IntersectionObserver` animation sleeping (`.stage[data-asleep]`), `ResizeObserver` block scaling (`[data-fit-frame]`), and theme/size/accent preview controls.
3. **User Interactions (Current Gaps):**
   - **Catalog Search & Filtering:** Purely client-side DOM filtering (`CatalogIndex.astro`) and in-memory array filtering (`SearchPalette.tsx`).
   - **Copy Code:** Copies pre-rendered React/HTML code string from `data-copy` attribute on free items.
   - **Copy Prompt:** Fetches `/api/prompt/${slug}`. Since it returns `403` in static builds (unless `PUBLIC_PRO_STUB=1`), the client redirects to `/pricing`.
   - **Sign In / Sign Up / Google OAuth:** `AuthCard.tsx` validates inputs client-side, calls `src/lib/auth.ts` stubs, and displays `"Sign-in is not connected yet."` / `"Google sign-in is not connected yet."`.
   - **Pricing / Checkout:** `PricingSection.astro` links to `/signin?plan=monthly|yearly|lifetime` (dead end because auth is stubbed).

---

## 4. Frontend-to-Backend Request Flow (Current State)

```mermaid
sequenceDiagram
    participant U as User Browser
    participant R as React Island / Script
    participant S as Caddy Static Server (dist/)

    U->>R: Click "Continue with Google" (AuthCard.tsx)
    R->>R: Call signInWithGoogle() in src/lib/auth.ts
    R-->>U: Return { ok: false, error: "Google sign-in is not connected yet." }

    U->>R: Click "Copy prompt" (CatalogDetail.astro)
    R->>S: GET /api/prompt/{slug}
    S-->>R: 403 { ok: false } (baked at build time)
    R->>U: Redirect to /pricing

    U->>R: Submit Newsletter (CtaForm.tsx)
    R->>S: POST /api/subscribe
    S-->>R: 404 / Method Not Allowed (Caddy file_server has no runtime POST handler)
```

---

## 5. Database Interaction Flow

**Not Applicable (No Database Present).**
All data reads happen at **build time** by importing TypeScript modules (`src/data/designs.ts`, `src/data/backgrounds.ts`, `src/content/components.manifest.ts`) and reading `content/prompts/*.md` from the filesystem.

---

## 6. Deployment Architecture (Current State)

```mermaid
flowchart TD
    Dev["Developer Push / PR"] --> GHA_CI["GitHub Actions: ci.yml (npm ci + npm run build)"]
    Merge["Merge to main"] --> GHA_Ship["GitHub Actions: ship.yml"]
    GHA_Ship --> Platform["Private Repo: designs-here/platform (updates site/PUBLIC_REF)"]
    Docker["Dockerfile"] --> Stage1["Stage 1: node:22-alpine (npm ci && npm run build)"]
    Stage1 --> Stage2["Stage 2: caddy:2-alpine (serves /srv on :80)"]
```
