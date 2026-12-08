# Asset & Blank Preview Audit (P1)

## Root Cause Diagnosis
1. **Asset Verification (`public/blocks/*`, `public/emails/*`):** All 26 image/SVG assets referenced in `src/data/designs.ts` exist on disk in `public/blocks/` and `public/emails/` with exact case (`0` missing).
2. **Why Block Previews (`App hub`, `Card ring`, `Feature grid`, `Footer with glow`, `Hero with grid and glow`, `Hero with nav`, `Logo sheet`, `Pricing`) Rendered Blank:**
   - `.stage--block` renders `<div class="stage stage--block" data-fit="1200"><div class="stage-fit">...</div></div>`.
   - `CatalogDetail.astro` did **not** set `stageFit.style.width = stage.dataset.fit + 'px'` before measuring `scrollWidth`/`scrollHeight`, and `.stage--block` had `overflow: hidden` without an explicit width, causing blocks to collapse or clip.
   - In `CatalogCard.astro`, `.fit-scale` started at `opacity: 0` until `fitCards()` measured a non-zero box; any block with initial `0` height stayed invisible (`opacity: 0`).
3. **Fix Applied:**
   - Set `fitBox.style.width = (stage.dataset.fit || 1200) + 'px'` in both `CatalogCard.astro` and `CatalogDetail.astro` (and re-run on `load`).
   - Added `scripts/check-assets.mjs` wired into `npm run catalog:check` to fail on any missing or case-mismatched asset under `public/`.
