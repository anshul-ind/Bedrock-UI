# cursor-round5.md

This file wins over `design.md`, `cursor-refine.md`, and `cursor-round4.md` where they disagree. `design.md` is updated to match.

## Stage

Preview boxes are `position: relative; overflow: hidden; isolation: isolate; contain: paint`. Media is `absolute; inset: 0`. The detail stage is 16/10, radius 28px, min-height 340px on small screens. Within 8% of 16/10, media uses `cover`. Otherwise `contain` on the sampled edge colour. Autoplay is muted, in view, and capped at about six videos. Full screen uses the Fullscreen API, then a fixed overlay.

## Detail pages

Free, Pro, and background pages share one template: breadcrumb, chips, title, description, stage, Access card, details (empty rows omitted), sponsors, the existing action row, and "More like this" when a category has at least four items. `CARD_TEXT` is `"headline"` or `"none"` (default `"headline"`).

## Page ends

`/` has FAQ, CTA, and footer. `/faq` keeps its CTA. `/pricing` keeps the FAQ and drops the CTA. Catalog, backgrounds, detail, how it works, and sponsor are footer only. Sign-in and account are footer only.

## Account and checkout

Sign-in is Google only, at `/sign-in`. `/signin` redirects and keeps the query string. `next` must be a single-slash path. `plan` is monthly, yearly, or lifetime. `from` is a catalog slug. Signed-in nav is Account, plus Get Pro for a free account, or a Pro chip.

Checkout creates a new Dodo session per click (`dodopayments` 2.63.1, test mode by default). The server maps the plan to a product id. The webhook reads `request.text()`, verifies the signature, and applies the event in one SQLite transaction. A bad signature is 400. A duplicate or unknown event is 200. A failure is 5xx and the webhook id is not marked processed. Lifetime is granted on `payment.succeeded` only when the product id is `DODO_PRODUCT_LIFETIME`. All three plans unlock every Pro component. Manage plan opens a Dodo customer portal session, or a labelled mailto when there is no customer id.

SQLite (`data/auth.db`) persists on one long-running Node process with a durable disk.
