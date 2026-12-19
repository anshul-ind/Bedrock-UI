# Tilted Gallery

Category: Cards  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: dom, marquee, gallery, tilt

Three rows of abstract cards scroll in opposite directions on a tilted plane behind a centred title and button.

## Prompt for a coding agent (copy this)

```text
Build "Tilted Gallery" as one HTML file, plain DOM + CSS transforms driven by render(t), no libraries.

What it is: Three rows of abstract cards scroll in opposite directions on a tilted plane behind a centred title and button.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Background: #1b1b20 to #0b0b0d
- Cards: eight CSS gradient faces: orange, navy, gold cone, cream/black split, sun, teal stripes, steel, dusk
- Text: #f5f1e8

Timeline (loop = 5.5 s):
- 0.0 to 5.5 s: Row 1 and 3 move left, row 2 moves right. Each row travels exactly the width of its repeating 4-card pattern (76 units), so the loop is seamless.

How it is built:
- Rows hold 24 cards (the 4-card pattern repeated 6 times); translateX = -(t/D) * 4 * pitch.
- The whole plane is rotated -12 degrees; a radial dark patch behind the text keeps it readable.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- ARTS list (replace with real images via background-image)
- tilt angle
- row count and speed (loops per 5.5 s)

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 dark gallery landing. Three rows of rounded abstract gradient cards (orange, navy, gold, cream, teal stripes, dusk purple) on a plane tilted about 12 degrees. The rows glide in alternating directions in a perfect loop. A centred white headline with one italic serif phrase and a frosted pill button sits on a dark soft glow. Seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (1.09 MB), poster: `poster.jpg`.
