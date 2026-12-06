<p align="center">
  <a href="https://designs.here">
    <img alt="designs.here" src=".github/assets/logo.svg" width="72">
  </a>
</p>

<h1 align="center">designs.here</h1>

<p align="center">Good designs. Yours to use.</p>

<p align="center">
  <a href="https://designs.here"><img alt="Website" src="https://img.shields.io/badge/designs.here-visit-2563ff?style=flat-square"></a>
  <a href="https://github.com/designs-here/designs.here/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/designs-here/designs.here?style=flat-square&color=2563ff"></a>
  <a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/code-MIT-2563ff?style=flat-square"></a>
  <a href="https://astro.build"><img alt="Built with Astro" src="https://img.shields.io/badge/built%20with-Astro-2563ff?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://designs.here"><img alt="The designs.here home page: a dithered blue wave behind the headline Good designs. Yours to use, with the first designs underneath" src=".github/assets/site.jpg" width="900"></a>
</p>

designs.here is a library of interface designs for React, HTML and Figma: small pieces, whole page sections and email templates. Open one, try it, copy the code. No account needed for the free ones.

This repo is the website. Every design is real, working code: what the site shows in a preview is exactly what you copy.

## What's in it

- **Pieces**: buttons, toggles, fields, sliders, badges and status parts, sized so they scale with your text.
- **Blocks**: whole sections of a page, such as heroes, pricing, a feature grid, a sign-in page and a footer.
- **Backgrounds**: animated backgrounds to put behind a headline, most of them painted by a small WebGL shader.
- **Emails**: templates built the way mail apps need, with a React Email version.
- **Options on every design**: light and dark, your own colour, and the code in React or HTML.
- **Copy to agent**: one click copies a design with instructions an AI coding agent can follow.
- **MCP**: add `https://api.designs.here/mcp` to your AI coding agent and it can find a design and put it into your project. See [designs.here/mcp](https://designs.here/mcp/).

## Run it

You need Node 22 or newer.

```sh
git clone https://github.com/designs-here/designs.here
cd designs.here
npm install
npm run dev
```

Built with [Astro](https://astro.build).

A merge to `main` ships to [designs.here](https://designs.here). Nobody pushes to `main` directly: every change is a pull request.

## Where things are

| Path                     | What's in it                                                  |
| ------------------------ | ------------------------------------------------------------- |
| `src/data/designs.ts`    | Every free design, as HTML, CSS and React                     |
| `src/data/handoff.ts`    | A design's files and the steps an agent follows to add it     |
| `src/pages/catalogue.json.ts` | The catalogue the MCP reads                              |
| `src/data/backgrounds.ts`| The animated backgrounds, built from one shared recipe        |
| `src/pages/designs/`     | The browse page and the page for one design                   |
| `src/components/`        | The site's own parts: top bar, footer, the dithered wave      |
| `src/styles/global.css`  | Colours, type and shared controls                             |

## Free and Pro

| What                                        | Where                                    |
| ------------------------------------------- | ---------------------------------------- |
| The free designs and this website           | This repo                                |
| Pro designs, agent skills and a licence key | [designs.here/pro](https://designs.here/pro/), a one-time payment |

Sign-in is Google or email and password. Monthly, Yearly, and Lifetime each unlock every Pro component. Password reset is hidden until `RESEND_API_KEY`, `SMTP_HOST`, or `SMTP_URL` is set. Those variables only turn the link on. This app does not send mail. Access is written by the Dodo webhook, not by the page the shopper returns to.

Checkout uses the official `dodopayments` SDK in test mode. Copy `.env.example` to `.env` and fill in `DODO_PAYMENTS_API_KEY`, `DODO_PAYMENTS_WEBHOOK_KEY`, and the three product ids. In the Dodo dashboard (test mode) create a monthly product, a yearly product, and a lifetime product, then add a webhook endpoint pointing at `https://<your-host>/api/webhooks/dodo` and copy its signing secret. For localhost, forward webhooks with the tool Dodo documents for your dashboard (their webhook delivery log can also resend an event). Pay with the test card shown in Dodo's checkout docs. Replaying the same `webhook-id` does not change the subscription row.

The database is a SQLite file at `data/auth.db`. This assumes one long-running Node process with a durable disk. The file does not survive a serverless or ephemeral filesystem.

`CARD_TEXT` in `src/content/catalog.ts` is `"headline"` by default. Set it to `"none"` to hide sample titles on listing cards.

## Contributing

Changes are welcome. Read [CONTRIBUTING.md](.github/CONTRIBUTING.md) first: bigger changes and new designs start with an issue, every change is a pull request a maintainer approves, and first-time contributors sign a short [CLA](.github/CLA.md). Security problems go through [SECURITY.md](.github/SECURITY.md), never a public issue.

## Licence

- **The website's code** is under the [MIT License](LICENSE).
- **The designs** are under the [designs.here licence](https://designs.here/licence/): use them in your own work and in client work, including products you sell. Do not resell or give away the designs themselves.
- **The name and logo** are ours. See [TRADEMARKS.md](.github/TRADEMARKS.md).

[LICENSING.md](.github/LICENSING.md) has the details. Icons in some designs are from [Reicon](https://reicon.dev) (MIT).

designs.here is made by [ServerOS Cloud Ltd](https://serveros.com).
