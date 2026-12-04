# Regression report

Checked `git log --oneline -30` and `git status`. The latest commit is `165c5f9` (reviews on the old designs.here homepage). Nothing after that is committed.

The How it works page, FAQ section, CTA, full footer, and the `yourlib` rename are untracked or uncommitted working-tree files. There is no commit to `git checkout`. The pages were rebuilt earlier from the second brief and then unwired:

- [src/pages/index.astro](../src/pages/index.astro) stopped rendering pricing, and [src/layouts/Site.astro](../src/layouts/Site.astro) swapped the full footer and CTA for a one-line footer.
- The nav brand and gallery title read `yourlib` from [src/config/site.ts](../src/config/site.ts), while [src/content/site.ts](../src/content/site.ts) already said Sutrix UI.
- [src/pages/how-it-works.astro](../src/pages/how-it-works.astro) was still the docs page. The nav pointed at `/#how-it-works` instead of that route.

Restored by rewiring those files, not by reverting the gallery. The prompt files named in the brief are not in the repo. The components on disk are the spec this pass followed.
