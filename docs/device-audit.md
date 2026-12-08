# Device Preview Audit (P4)

## Root Cause
Previously, live previews were rendered inline inside the parent document, so CSS media queries evaluated against the browser viewport rather than the preview container width. Changing `.device-frame` width had no effect on `@media` breakpoints, and a ~720–860px stage on desktop triggered tablet rules even when **Desktop (1280px)** was selected.

## Fix Applied
- Added an isolated `/preview/[slug]` route (`noindex, nofollow`) rendered inside an `<iframe>` inside `.device-frame`.
- Logical widths: **Desktop = `1280px`**, **Tablet = `768px`**, **Mobile = `390px`**.
- When `1280px` (or `768px`) exceeds the visible stage width, the iframe scales down smoothly via `transform: scale(stageW / targetW)` so desktop media queries (`1280px`) render at true desktop layout without collapsing.
- `Dark/Light`, `Size (S/M/L)`, `Colour`, and `Reload` sync to the iframe via `postMessage`.
