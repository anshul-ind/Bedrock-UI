# Branding hits left in place

Changed in the previews: the Dithered wave description, the Logo sheet mark (now an S), and the word Logoipsum inside component markup (now Sutrix), including Hero with nav and Footer with glow.

Left alone because `src/data/designs.ts` is under the designs.here licence, not the site licence:

- The licence comment at the top of `src/data/designs.ts`
- Boat loader description, dock and app hub marks, and the email image URLs on `https://designs.here/`
- `src/components/Nav.astro` (the old blue header) still says designs.here
- `src/data/site.ts` company, API, and github URLs
- `src/pages/terms.astro`, `privacy.astro`, `licence.astro`, `refunds.astro`
- `src/data/handoff.ts` still mentions the Logoipsum placeholder instruction

No `LGPSM` string was in the source. That lettering was inside the Logoipsum SVG paths, which were replaced with the word Sutrix.

The whole of `src/data/designs.ts` and `src/data/backgrounds.ts` reads as copied template source. Do not redistribute it until the licence is confirmed.
