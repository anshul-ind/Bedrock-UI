# Round 6

This file wins over `design.md`, `cursor-round5.md`, and earlier prompts where they disagree.

Overrides from earlier rounds:

- Sign-in is Google and email/password, not Google only.
- `/faq` ends with the footer. There is no CTA on that page.
- A detail page has one access card, not three or four.
- Listing sample type is `4cqw` with a visible `1.5cqw` subtitle.
- Search rows have no leading letter or image. A thumbnail shows only on hover or keyboard selection.

Amendments applied with the plan:

1. Better Auth is 1.7.29. `account.accountLinking.disableImplicitLinking` is true. A Google login that matches an existing password account shows: "This email already has an account. Sign in with your original method."
2. `[hidden] { display: none !important }` is global. Detail routes are `prerender = false` and send `Cache-Control: private, no-store`.
3. Paid-kit files under `public/blocks` stay gitignored. They are not referenced by the current design HTML.
4. `docs/catalog-audit.md` has a checked-by column. The script does not claim pixel checks.
5. No posters were captured. A still-broken card would be unpublished instead.
6. Nearest category means the closest entry in `src/content/categories.ts`, with the earlier entry winning a tie.
7. Rewritten descriptions are listed in the round report for approval.
8. The expand icon is only on Full screen. The overlay uses a close icon.
9. The clip name is `docs/inbox/20261206-1351-22_4062894.mp4`. It was not in the repo, so it was not added. It stays unpublished when it is added.
