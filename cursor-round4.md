# cursor-round4.md

This file wins over `design.md`, `cursor-bugfix.md`, `cursor-fix.md`, and `cursor-refine.md`.

It changes the hero dot alpha, removes the scroll progress line, sets the Free/Pro button matrix, and sets which pages end with the FAQ, the CTA, and the footer.

## Hero dots

Hero only. Cell 14 CSS px. Dot radius about 0.6 CSS px. Colour `vec3(.62,.66,.74)`. Alpha base 0.08, peak 0.18. Strong vignette. Bottom 30% fades out.

```glsl
float a=dotv*(.08+.10*sh)*vig*fade;
gl_FragColor=vec4(vec3(.027,.031,.043)+vec3(.62,.66,.74)*a,1.);
```

The brightest dot centre should sit 14 to 28 RGB levels above `#07080b`.

## Previews

`fill` for backgrounds, canvases, videos, and images: absolute, inset 0, no scale. `fit` for fixed markup: shrink only (`k <= 1`). Listing cards prefer a video, then a poster, then the live render.

## Video

Preview videos autoplay muted, loop, and play inline, with no native controls. At most 6 listing videos play at once. Reduced motion shows the poster and a play/pause toggle. The landing demo frame keeps its own play button.

## Buttons

Not Pro, free item: Copy code, heart, link. Not Pro, Pro item: Unlock with Pro, heart, link. Pro user: Copy code and Copy prompt on both.

## Chrome

No "Menu" text on desktop. The hamburger is an icon below 1100px. No scroll progress line. The pill uses `backdrop-filter: blur(18px)` and `rgba(10,12,16,.72)`.

## Page ends

FAQ only on `/` and `/faq`. CTA and footer on the marketing and catalog pages. None of the three on `/signin`, `/signup`, `/forgot-password`, and `/profile`.

## Backend

Phase B waits for approval. Do not install auth or database packages before that. A partial Better Auth setup already exists and is not the production stack until it is approved.
