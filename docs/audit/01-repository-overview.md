# 01 — Repository Overview

> **Audit Scope:** Read-only architectural and technical audit of `c:\Sutrix-UI` (specifically the `designs.here/` project). No source code, packages, or schemas were modified.

---

## 1. Project Overview

**Sutrix UI** (package name `sutrix-ui`, version `0.1.0`) is currently a **static web application** built with **Astro 7.4.1** and **React 19.3.1**. It is a dark-themed UI component and animated shader background showcase/library.

The repository originated as a fork/rebrand of `designs.here` (an open-source design library by ServerOS Cloud Ltd) and is currently mid-transition into **Sutrix UI**:
- Marketing & landing pages (`/`), pricing (`/pricing`), FAQ (`/faq`), how-it-works (`/how-it-works`), and auth UI stubs (`/signin`, `/signup`, `/forgot-password`) use the **Sutrix UI** dark design system (`src/styles/site.css`, `Site.astro`, `Landing.astro`).
- Legacy `designs.here` pages (`/pro`, `/mcp`, `/licence`, `/terms`, `/privacy`, `/designs/*`) remain in the codebase alongside `Base.astro` and `src/styles/global.css`.
- Backend API routes, authentication, database persistence, and payment checkout are **not yet implemented**—they exist only as build-time stubs or static placeholders.

---

## 2. Repository Structure

The workspace root `c:\Sutrix-UI` is a **single-repository** (not a monorepo; no `pnpm-workspace.yaml`, `turbo.json`, or `nx.json` exists):

```text
c:\Sutrix-UI\
├── package-lock.json            # Stray 88-byte empty lockfile at workspace root
└── designs.here\                # Actual Astro application root
    ├── .astro\                  # Generated Astro types & metadata
    ├── .github\                 # CI/CD workflows (ci.yml, ship.yml), CLA, issue templates
    ├── content\prompts\         # Markdown prompt files (e.g., glowcap.md)
    ├── dist\                    # Static build output (133 generated pages/assets)
    ├── docs\                    # Existing audit/migration notes (branding-hits.md, etc.)
    ├── public\                  # Static assets: media/ (mp4 + posters), blocks/, emails/, og.png
    ├── src\
    │   ├── components\          # Astro & React UI components (landing, catalog, site, search)
    │   ├── config\site.ts       # Sutrix UI marketing copy, nav links, sponsor config
    │   ├── content\             # Catalog aggregator, manifest, pricing, FAQ, story, docs
    │   ├── data\                # Component source code (designs.ts, backgrounds.ts, handoff.ts)
    │   ├── layouts\             # 5 Astro layouts (Site, Landing, Library, Catalog, Base)
    │   ├── lib\                 # Stubbed auth.ts and entitlement.ts
    │   ├── pages\               # File-based Astro routes + static API stubs (pages/api/)
    │   └── styles\              # site.css (Sutrix dark tokens) & global.css (legacy designs.here)
    ├── astro.config.mjs         # Astro config (static output, React integration, devToolbar off)
    ├── Dockerfile               # Multi-stage Node 22 build -> Caddy 2 static file server
    ├── package.json             # Dependencies & npm scripts (dev, build, preview)
    ├── tsconfig.json            # Extends astro/tsconfigs/strict
    └── design.md                # Design system tokens & motion specification
```

---

## 3. Existing Technologies (Verified)

| Category | Verified Technology |
|---|---|
| Framework | Astro `7.4.1` (`output: "static"`) |
| UI Library | React `19.3.1` + `@astrojs/react` `7.1.0` |
| Language | TypeScript (strict via `astro/tsconfigs/strict`), Astro templates, CSS Modules + Global CSS |
| Animation / Scroll | `framer-motion` `14.14.0`, `lenis` `1.3.29` |
| Icons / Fonts | `reicon` `1.2.5`, `@fontsource-variable/geist`, `geist-mono`, `inter`, `@fontsource/instrument-serif` |
| Build / Bundler | Vite + Rolldown (bundled with Astro 7) |
| Runtime / Hosting | Node.js `v22.23.1`, Caddy `2-alpine` (in `Dockerfile`) |
| Database / ORM | **None** |
| Auth / Payments | **None** (stubbed in `src/lib/auth.ts`, `src/lib/entitlement.ts`, `src/pages/api/*`) |
| Testing / Linting | **None** (no ESLint, Prettier, Vitest, Jest, or Playwright configured) |

---

## 4. Application Modules & Entry Points

### Frontend Entry Points
- **Home Page:** `src/pages/index.astro` (uses `Site.astro` layout, renders `Hero.astro`, `ScrollStory.tsx`, `ParallaxGallery.tsx`).
- **Catalog Browse:** `src/pages/components/index.astro` and `src/pages/backgrounds/index.astro` (using `Catalog.astro` + `CatalogIndex.astro`).
- **Catalog Detail:** `src/pages/components/[slug].astro` and `src/pages/backgrounds/[slug].astro` (using `Catalog.astro` + `CatalogDetail.astro`).
- **Auth UI Pages:** `src/pages/signin.astro`, `src/pages/signup.astro`, `src/pages/forgot-password.astro` (render `AuthCard.tsx`).
- **Marketing & Legal:** `pricing.astro`, `faq.astro`, `how-it-works.astro`, `contact.astro`, `sponsor.astro`, `pro.astro`, `mcp.astro`, `terms.astro`, `privacy.astro`, `refunds.astro`, `licence.astro`.
- **Machine-Readable Endpoints:** `src/pages/catalogue.json.ts` (MCP catalog JSON), `src/pages/sitemap.xml.ts`.

### Backend / API Entry Points (Static Build-Time Stubs)
- `src/pages/api/prompt/[slug].ts`: `GET` handler that only runs at build time (`getStaticPaths` for `glowcap`) and checks `PUBLIC_PRO_STUB === '1'`.
- `src/pages/api/subscribe.ts`: `POST` handler that validates email regex and returns `{ ok: true }` without persisting anything.
- `src/pages/api/sponsor.ts`: `POST` handler that parses `FormData` and writes to `data/sponsor-uploads/` (non-functional on static hosting; returns 501/404 in static `dist/`).

### Shared Libraries & Data Modules
- `src/lib/auth.ts`: Stubbed `signIn`, `signUp`, `forgotPassword`, `signInWithGoogle` returning `{ ok: false, error: '...' }`.
- `src/lib/entitlement.ts`: Stubbed `getEntitlement()` reading `import.meta.env.PUBLIC_PRO_STUB === '1'`.
- `src/content/catalog.ts`: Merges 50 template designs (`src/data/designs.ts` + `src/data/backgrounds.ts`) and 18 Sutrix showcase items (`src/content/components.manifest.ts`) into 68 `CatalogItem` entries.
- `src/data/handoff.ts`: Generates React/HTML code tabs and AI agent installation steps (`filesFor`, `stepsFor`).

---

## 5. Development Workflow

- **Package Manager:** `npm` (`10.9.8` verified; `designs.here/package-lock.json` present).
- **Commands (from `c:\Sutrix-UI\designs.here`):**
  - `npm run dev` — starts `astro dev`
  - `npm run build` — runs `astro build`, outputting 133 static pages to `dist/`
  - `npm run preview` — runs `astro preview`
- **CI/CD (`.github/workflows/`):**
  - `ci.yml`: Runs `npm ci` and `npm run build` on Node 22 for pull requests.
  - `ship.yml`: On push to `main`, clones private `designs-here/platform` repo via `PLATFORM_DEPLOY_KEY` and writes `GITHUB_SHA` to `site/PUBLIC_REF`.
- **Git State:** Latest commits (`268952d`, `598b02a`, `69b2fec`) contain the Sutrix UI pages, catalog, media, and branding updates.
