# Adding a component

Only add work you own or are licensed to use.

1. Pick a kind: `component`, `background`, `svg`, or `email`.
2. Pick a category from `src/content/categories.ts`. Do not invent one here. Proposed categories are in `docs/components-categories.md`.
3. Create `src/content/library/<kind>/<slug>/`.
4. Add `meta.json` with name, slug, kind, category, tier (`free` or `pro`), a description of at most 90 characters, madeFor, license, tags, added (`YYYY-MM-DD`), canvas width and height, aspect, bg, and published.
5. Add `poster.webp` (1280 by 800) or, if you cannot encode WebP yet, `poster.png`. Add `preview.mp4`, `preview.webp`, or `preview.svg`.
6. Put the source files in `source/`. A Pro item also needs `prompt.md`.
7. Run `npm run catalog:check`. It fails on a missing field, an unknown category, a long description, a missing poster, a duplicate slug, a brand string (`designs.here`, `yourlib`, `scrolltide`, `snapblocks`), or a Pro item without a prompt.
8. Run `node scripts/build-catalog.mjs`. That writes `src/content/catalog.generated.ts` and sanitises SVG (no script, no event handlers, no foreignObject, no external links, no style blocks, no fixed width or height, ids prefixed).
9. Leave `published` false until you want the item in the sidebar, search, and sitemap.
10. A background clip in `docs/inbox/` stays unpublished until you confirm you can ship it.
