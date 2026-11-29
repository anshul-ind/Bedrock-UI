# Contributing to designs.here

Thanks for wanting to help. This page explains how changes get into the site, so your time isn't wasted.

## Before you write code

- **Small fixes** (typos, a broken style, an obvious bug with a clear fix): just open a pull request.
- **Anything bigger** (a new design, a change to an existing design's look, a new dependency, a change to how the site works): open an [issue](https://github.com/designs-here/designs.here/issues/new/choose) first and wait for a maintainer to agree on the approach. Pull requests for big changes nobody agreed to are likely to be closed.
- **Security problems**: never in public. Follow [SECURITY.md](SECURITY.md).

Some designs belong in Pro, which isn't in this repo (see [LICENSING.md](LICENSING.md)). If we think that's where an idea fits, we'll say so in the issue.

## The CLA

The first time you open a pull request, a bot asks you to sign our [Contributor License Agreement](CLA.md) by posting a comment. You only do this once. You keep the copyright in your work; the CLA lets us ship it on the site and in Pro. We can't merge a pull request until everyone who made commits in it has signed.

## Pull requests

- One change per pull request. Keep it focused and small, ideally under 500 changed lines.
- No more than 3 open pull requests at a time, please.
- Fill in the template: what changed, why, and how you tested it. Add a screenshot for anything you can see.
- Don't mix in unrelated formatting or renames.
- Keep the build green (`npm run build`).
- Write plain, short copy. British spelling in the site's own text ("colour", "licence"). No em dashes in the UI.

## Adding or changing a design

Designs live in `src/data/designs.ts`. Each one is real, working code: what the preview shows is exactly what people copy. The notes at the top of that file explain the conventions. The short version:

- Only submit work that is yours. No copies of another product's design, and no art, photos or icons you can't license. Say where anything third-party came from.
- Sizes in `em`, colours through the `--dh-*` variables with a plain fallback, so the design follows the preview's light, dark and colour options.
- Every design needs the HTML, the CSS and the React version, and they must match.
- Check it in light and dark, at phone width, and with reduced motion switched on.
- Placeholder brands use [Logoipsum](https://logoipsum.com), not real companies.

## How review works

- Nobody pushes to `main` directly. Every change is a pull request that a maintainer approves, and new pushes reset that approval.
- Conversations have to be resolved before merge.
- We squash-merge, so your pull request becomes one commit on `main`. The pull request title becomes the commit title, so make it say what the change does.
- A merge to `main` ships to [designs.here](https://designs.here) within a couple of minutes.
- We may ask for changes, push small fixes to your branch, or close a pull request that doesn't fit. We'll always say why.

## Using AI tools

You can, but you're responsible for every line you submit. Read [AI_POLICY.md](AI_POLICY.md) before you do.

## Running the site locally

You need Node 22 or newer.

```sh
git clone https://github.com/designs-here/designs.here.git && cd designs.here
npm install
npm run dev
```

The Pro designs, the account area, sign-in and checkout are kept private. The site builds and runs without them: you see the free designs, and those links lead nowhere.
