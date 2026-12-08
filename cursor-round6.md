# cursor-round6.md: Readable Cards + Ribbon Hero Shader

This file wins over earlier files, including the previous round 6 notes. It replaces the black dotted hero shader with the ribbon shader, and it changes how listing cards size their previews. Detail pages are not touched.

## Confirmed

| # | Finding |
|---|---|
| H1 | Live-markup cards were specks because the preview sat in an 880px sheet that only scaled down. |
| H2 | Background headlines were `cqw` type inside that same scaled sheet, so the type was scaled twice. |
| H3 | The detail stage stays as it is. |
| H4 | The reference is one slow blurred ribbon on near-black, with film grain. |
| H5 | Palette: cream-pink core, coral, violet, periwinkle, indigo, and a dim green at the base. |
| H6 | The four-corner mark is the Full screen icon, not the shader. |

## Cards

Fill cards (canvas or other full-bleed visuals) cover the card. The headline is HTML outside any scaled element: `clamp(18px, 7.5cqw, 28px)`, weight 700, two lines. The subtitle stays hidden. `CARD_TEXT` stays `"headline"` or `"none"`.

Fit cards with no video or poster scale once:

`k = clamp(min(frameW * 0.62 / contentW, frameH * 0.62 / contentH), 0.25, 3)`

Video and poster cards use `object-fit: cover`.

## Hero

`ShaderBackground.astro` draws the ribbon. Desktop `cx` is `0.30` and gain is `1`. Below 768px, `cx` is `0.50` and gain is `0.60`. Reduced motion draws `t = 4`. Without WebGL, two blurred gradients sit on `var(--bg)` under an SVG noise layer at 6% opacity. Reference frames are in `docs/reference/`.
