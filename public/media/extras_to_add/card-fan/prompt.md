# Card Fan

Category: Cards  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: cards, fan, deck, dom, transform

A stack of seven abstract cards fans open from one pivot, a lift wave passes along the fan, then the deck closes again.

## Prompt for a coding agent (copy this)

```text
Build "Card Fan" as one HTML file, plain DOM + CSS transforms driven by a render(t) function, no libraries.

What it is: A stack of seven abstract cards fans open from one pivot, a lift wave passes along the fan, then the deck closes again.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Stage: #f5f7fb to #e5e9f1
- Card art: orange, blue stripes, yellow, pink conic, mint, black/red split, violet ring
- Chips: #4d6bff and #12b886

Timeline (loop = 5.5 s):
- 0.0 to 0.5 s: Closed deck, cards offset by a few pixels so the stack has depth.
- 0.5 to ~1.7 s: Fan opens from the centre card outward (50 ms stagger, ease-out-back with a small overshoot), 13.5 degrees between cards.
- 1.3 to 2.0 s: Two name chips pop in above the fan.
- 1.95 to 3.6 s: A lift wave travels along the fan: each card rises 2.4 units and scales 5% for 450 ms, 200 ms after its neighbour.
- 3.5 to 3.95 s: Chips fade out.
- 3.75 to ~4.9 s: Deck closes (cubic in-out, 40 ms stagger). Held closed until 5.5 s, so the loop is seamless.

How it is built:
- Each card is absolutely positioned with transform-origin at its bottom centre, so rotate() fans it around one shared pivot.
- transform = translate(dx, dy) rotate(angle) translateY(-lift) scale(s); everything is computed from t.
- Card art is plain CSS gradients (no images). Sizes use a --u unit = 1% of a 4:3 stage width, so the component scales with the frame.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- ARTS (card faces, any CSS background)
- SPREAD (degrees between cards)
- timings in render()
- chip text

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 shot on a pale grey-blue studio background with a soft floor shadow. A stack of seven abstract gradient cards, in orange, blue stripes, yellow, pink, mint, black and red, and violet, sits closed in the lower middle. The stack fans open around one pivot with a small overshoot, two small name bubbles pop in above it, a wave of lift travels across the fan card by card, then the fan folds back into the stack. Clean soft shadows, no text except tiny card numbers and the bubbles, no camera movement, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.38 MB), poster: `poster.jpg`.
