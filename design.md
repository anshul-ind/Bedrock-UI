# design.md: Design System (source of truth)

Keep this file in the repo root. Every section built by Cursor must read this first. If a value here conflicts with anything else, **this file wins**. Hero values come from `shader.md`.

## 1. Page structure and theme

The page is **dark**, including the gallery. Feathers use the page background, not white.

| Order | Section                          | Theme                             | Height model                                                |
| ----- | -------------------------------- | --------------------------------- | ----------------------------------------------------------- |
| 1     | Hero (nav, headline, demo video) | dark, dotted shader               | normal flow                                                 |
| 2     | Story timeline ("Three moves")   | dark                              | pinned, about 340vh                                         |
| 3     | Gallery                          | dark cards on the page background | `--gallery-h: clamp(420px, 50vh, 560px)`, 360px below 768px |
| 4     | FAQ, CTA, and the full footer    | dark                              | normal flow                                                 |

The nav is scroll-scrubbed via a single `--p` (`0` to `1`, `p_target = clamp(scrollY / 120, 0, 1)`, damped `0.18` per frame): plain at `p = 0` (`64px` height, `1280px` max-width, transparent) and a glass pill at `p = 1` (`56px` height, `1080px` max-width, `rgba(10,12,16,.62)`, `16px` blur, `1px solid rgba(255,255,255,.10)`), with `.nav-left` (`[logo] [links]`, `40px` gap) and `.nav-right` (`12px` gap). `--nav-offset` is `72px`. Hero dot shader is clipped to the hero (`14px` cell, `0.040 + 0.012*sh` radius, `vec3(.62,.66,.74)`, alpha `0.05..0.12`) with an eased bottom `mask-image` fade (`58%` to `100%`) and a `200px` `.hero-seam` gradient into `var(--bg)`. Catalog cards use a 16/10 preview frame (`#07080b`, transparent `.stage` override scoped to `.catalog-card .stage-wrap`): live-markup cards use `k0 = 0.36 * frameW / contentW`, `k = clamp(k0, 0.5, 1.35)` with `10px` min text floor and `0.90` max fit; background card headlines use `clamp(13px, 5cqw, 18px)` (`600`, `max-width: 78%`). Detail stages never scale up (`k <= 1`); live previews render inside an isolated `/preview/[slug]` `<iframe>` (`noindex`) supporting `1280px` / `768px` / `390px` device widths (scaled down to fit when wider than the stage). Backgrounds and Templates use full-bleed `cover` preview mode (`previewMode: 'bleed'`). `ACCESS_RULES`: Free items = Copy prompt free, Copy code Pro; Pro items = both Copy prompt and Copy code Pro (`GET /api/prompt/[slug]`, `GET /api/code/[slug]`), with both buttons always visible. Scrollbars use `scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.22) transparent;` (`.scroll-thin`). `npm run check:media` runs in `prebuild` and `npm run catalog:check` includes `scripts/check-assets.mjs`. Page-section matrix: `/` renders Hero → ScrollStory → Gallery → FAQ → CTA → Footer (Pricing on `/pricing` only); `/faq` renders FAQ → Footer; all other routes render Footer once globally. All library media lives in `public/media/` (`shaders/`, `templates/`, `posters/`) and is resolved via `mediaPath()`.

The gallery wall is `rotateX(58deg) rotateZ(-30deg)`. Each row is duplicated and drifts on `translate3d` for 70–110s. Hover slows the drift. Reduced motion holds the wall still. Catalog pages (`/components`, `/backgrounds`) use the same dark tokens: stage `#0f0f0f`, code `#0d0d0d`, a white active pill, and a glass dock. Premium is a badge that links to `/pricing`.

## 2. Tokens

```css
:root {
  /* dark surfaces */
  --bg: #07080b; /* page */
  --surface: #0f0f0f; /* cards (use at 95% opacity) */
  --ink: #f4f5f7; /* fg */
  --mute: #9aa0ab; /* muted text */
  --dim: #6b7078; /* dimmest text, labels */
  --line: rgba(255, 255, 255, 0.08);
  --line-strong: rgba(255, 255, 255, 0.14);
  /* accents */
  --neon: #7dffb2; /* "signal" accent */
  --blue: #3b6dff;
  --ok-bg: #16261c;
  --ok-fg: #7be3a4;
  --ok-ring: rgba(60, 207, 122, 0.4); /* "Copied" state */
  /* white section (gallery only) */
  --paper: #ffffff;
  --paper-ink: #0b0b0e;
  --paper-mute: #55585f;
  /* shape */
  --r-card: 22px;
  --r-tile: 18%;
  --r-pill: 999px;
  /* motion */
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --t-fast: 200ms;
  --t-base: 300ms;
  --t-slow: 500ms;
}
```

Tailwind mapping (if the repo uses Tailwind): `line`, `line-strong`, `fg`, `muted`, `dim`, `signal` (= `--neon`), `font-display`. Define them in the theme so the reference markup works unchanged.

## 3. Typography (no substitutions)

- **Sans / UI:** Inter Tight (400, 500, 600, 700, 800)
- **Serif / accent:** Instrument Serif (400 and 400 italic)
- **Mono (code, prompt rows, terminal):** `ui-monospace, "SF Mono", Menlo, Consolas, monospace`
- **`font-display`** = Inter Tight (used for card titles, tracking `-0.02em`)

| Role                    | Spec                                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero H1 line 1          | Inter Tight 800, `clamp(42px,8vw,96px)`, lh .98, ls `-0.04em`                                                                                     |
| Hero H1 line 2          | Instrument Serif italic 400, 1.08em, `--neon`, glow `0 0 36px rgba(125,255,178,.45)`                                                              |
| Section H2 (dark)       | Inter Tight 800, `clamp(30px,5vw,56px)`, lh 1.02, ls `-0.035em`; second line Instrument Serif italic 400, `--mute`                                |
| Eyebrow label           | Inter Tight 500, 12px, uppercase, ls .08em, `--mute`, inside a 1px `--line` pill                                                                  |
| Step title              | Inter Tight 600, 22px, ls `-0.02em`                                                                                                               |
| Body / step description | Inter Tight 400, 15 to 16px, `--mute`                                                                                                             |
| Card title              | `font-display` 600, 18px, ls `-0.02em`                                                                                                            |
| Mono rows               | 12.5px, `--mute`; "dim" parts `--dim`                                                                                                             |
| Gallery H2 (white)      | Inter Tight 700, `clamp(40px,5.5vw,72px)`, lh 1, ls `-0.04em`, `--paper-ink`, followed by an outlined chip ("Library", 1.5px border, radius 10px) |
| Gallery body            | Inter Tight 400, 17px, `--paper-mute`, max-width 460px                                                                                            |
| Nav links               | Inter Tight 500, 15px, `--mute`, hover `--ink`                                                                                                    |
| Step number (story)     | Inter Tight 500, 14px, ls .04em                                                                                                                   |

## 4. Components

**Primary button (dark theme):** white pill, `#07080b` text, 600 15px, padding 10px 18px, neon glow `0 0 0 4px rgba(125,255,178,.12), 0 0 28px rgba(125,255,178,.35)`; hover increases the glow. See `shader.md`.

**Primary button (white section):** near-black pill `#0b0b0e`, white text, 600 15px, padding 12px 22px, subtle neon ring `0 0 0 4px rgba(125,255,178,.25)`.

**Card (prompt card / terminal / stage):** radius 22px, `1px solid var(--line-strong)`, background `rgba(15,15,15,.95)`, `backdrop-filter: blur(...)`, shadow `0 40px 100px -30px rgba(0,0,0,.95)`.

**Copied pill:** height 36px, padding 0 16px, 13px 600, bg `--ok-bg`, text `--ok-fg`, `ring-1` `--ok-ring`, check icon 13px, stroke 2.6. Transition all 300ms.

**Gallery tray card (white section):** background `rgba(255,255,255,.75)`, `1px solid rgba(0,0,0,.04)`, radius 28px, padding 14px, shadow `0 30px 60px -28px rgba(20,20,30,.22), 0 2px 6px rgba(20,20,30,.05)`; inner media radius 16px, `object-fit: cover`.

**Nav icon buttons:** 36px circles. Search: filled `rgba(255,255,255,.08)`. Add (+): `1px dashed rgba(255,255,255,.3)`, transparent. Both hover to `--ink`, focus ring `--neon`.

**Rail (story timeline):** 2px vertical line `--line`; fill is `--neon` with `0 0 12px` glow; step circles 32px, `1px --line`, active circle gets neon border, neon number, and glow.

## 5. Motion rules

- Scroll-scrubbed animation is driven by one progress value per section (0 to 1). Use Framer Motion `useScroll` plus `useTransform`, or GSAP ScrollTrigger, whichever the repo already has. Do not mix both.
- Discrete state changes (active step, "Copied", row reveals): 300ms, `--ease`, rows stagger 80ms with a small `translateX(-8px)` to 0.
- Everything must reverse cleanly when scrolling up.
- `prefers-reduced-motion: reduce`: no pinning, no scrubbing. Show each section in its final, readable static layout.
- Only animate `transform`, `opacity`, and `filter`. No layout-thrashing properties.
- Lenis smooth-scroll is optional; if added, it must be the only scroll library and wrapped once at the app root.

## 6. Media inventory

Shippable files are in `public/media/`: lowercase `ui-1.jpg` through `ui-11.jpg`, the ten mp4s, and first-frame posters in `public/media/posters/`. The reference recording is not in `public/` and its filename is in `.gitignore`. Videos are muted, looped, `playsInline`, `preload="metadata"`, and only play while on screen.

## 7. Accessibility baseline
- One `h1` per page, then `h2` per section. Pinned sections still read in logical DOM order.
- Decorative canvases, tiles, and stage visuals: `aria-hidden="true"`; the meaning must exist in real text.
- `:focus-visible { outline: 2px solid var(--neon); outline-offset: 3px }` on dark; on the white section use `--paper-ink`.
- Text contrast of at least 4.5:1 in both themes.

## 8. Detail sidebar
`CatalogSidebar` (`240px` sticky, `top: calc(var(--nav-offset) + 24px)`, `max-height: calc(100vh - var(--nav-offset) - 48px)`) groups published items by `categories.ts` order (alphabetical within each group, live search, `sessionStorage` group expand state). Desktop `1280px+` uses 3 columns (`240px | minmax(0,1fr) | 320px` inside `1360px`); `1024–1279px` moves `.side-panel` below the stage; `< 1024px` opens as a drawer via "Browse components".

- One `h1` per page, then `h2` per section. Pinned sections still read in logical DOM order.
- Decorative canvases, tiles, and stage visuals: `aria-hidden="true"`; the meaning must exist in real text.
- `:focus-visible { outline: 2px solid var(--neon); outline-offset: 3px }` on dark; on the white section use `--paper-ink`.
- Text contrast of at least 4.5:1 in both themes.

## 9. Round 9: Card Media, Mobile Drawer, Breakpoints & Responsive Audit
- **Static card media rule:** Listing cards and "More like this" cards never create WebGL contexts. Live-canvas backgrounds use static 640×400 WebP snapshots (< 80KB) generated by `npm run build:card-media` (`scripts/build-card-media.mjs`) into `public/media/cards/<slug>.webp` and registered in `catalog.ts`. Video cards cap concurrent playback at 6 on desktop and 4 on phones (`< 640px`), remove their shimmer skeleton only on `loadeddata`/`canplay`, and initialize idempotently via `initCatalog()` on load, `astro:page-load`, `pageshow` (`persisted`), and `visibilitychange`.
- **Navbar & mobile drawer (`1100px` breakpoint):** Desktop (`>= 1100px`) keeps the scroll-scrubbed glass pill without any site-wide theme toggle. Below `1100px`, the bar renders only the logo (left) and a `44×44px` hamburger button (right) that opens `#nav-drawer` (`width: min(86vw, 340px)`, `100dvh`, `rgba(11,12,16,.98)`, right slide, dimmed backdrop, live search, `56px` link rows, Sponsor link, and bottom Sign in / CTA actions, focus-trapped with Esc/backdrop/route-change close and body scroll lock).
- **Responsive breakpoints & touch targets:** Phone `< 640px` (catalog grid 1 col `< 480px`, 2 cols `480–999px`, 3 cols `>= 1000px`; detail stage `4/3`, device toggle hidden, sticky bottom bar with safe-area padding), large phone / tablet `640–1099px`, desktop `>= 1100px`. Below `1100px`, interactive targets enforce `min-height: 44px` and phone inputs enforce `font-size: 16px` / `min-height: 48px`.
- **Responsive audit:** `npm run audit:responsive` (`scripts/audit-responsive.mjs`) verifies all 14 routes × 13 viewports (`320` to `1920` + `844×390` landscape) for zero horizontal overflow, viewport bounds, touch target size, and input font size, saving screenshots to `docs/responsive/<route>-<width>.png`.
