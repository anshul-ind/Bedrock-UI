# Sutrix UI landing

## Restore

- [x] Brand is Sutrix UI from `src/content/site.ts`. Nav order is Components, Backgrounds, Pricing, How it works, FAQ.
- [x] Landing order is hero, story, gallery, pricing, FAQ, CTA, footer.
- [x] Gallery is half a viewport, dark, and the rows drift.
- [x] `/components` and `/backgrounds` use the dark catalog. `/designs/*` redirects.
- [x] No public design is marked premium. Sutrix items default to free and are marked CONFIRM.

# Sutrix UI landing

## Story

- [x] Locked 880×540 card, scaled to the viewport, max height 560px.
- [x] Rail is 17/13px. Inactive body stays at 40% opacity.
- [x] Step 1 tilts and blurs with scroll, and reverses.
- [x] Step 3 windows are both 404×340 and share a row.
- [x] Below 768px the canvas is 360×440.
- [x] Reduced motion shows the three final cards.
- [x] No trailing empty band and no white join into the gallery.

## Gallery

- [x] Background stays `--bg`. The white field and the serif headline are gone.
- [x] Chips are dark glass. Light and dark stills each have a visible edge.
- [x] Below 768px six stills remain.

## Pages

- [x] Home, pricing, FAQ, how it works, sign-in, sign-up, forgot password, contact, and refunds use the site layout (nav, CTA, footer).
- [x] `/components` uses the library layout and does not render the CTA or footer.
- [x] Pricing amounts are 29 / 108 / 239. Discounts are computed. Feature flags are marked CONFIRM in `src/content/pricing.ts`.
- [x] FAQ accordion is one-open, keyboard operable.
- [x] Auth is a stub in `src/lib/auth.ts`. Newsletter posts to `/api/subscribe`, which does not call a provider yet.
- [x] How it works is written from this repo.
- [x] Refunds is a visible DRAFT. `TERMS_DRAFT_sutrix.md` is not in the repo, so `/terms` and `/privacy` are still the existing designs.here pages.

## Check

- [x] `design.md` matches the tokens in `src/styles/site.css`.
- [x] `npm run build` passes.
- [x] No `scrolltide` or `snapblocks` in `src/` or `public/`.
- [x] Sitemap includes the new public routes. Sign-in stays out, matching the existing sitemap rule.
- [x] Backgrounds & Templates use full-bleed `cover` preview mode; `CtaSection` is landing-only, `FaqSection` is `/` and `/faq` only, and `Footer` is global across all routes.
- [x] Added 10 new shader & template media entries via `mediaPath()`, Trending row on `/components`, newest-first sorting, and `tier: 'pro'` badges.
