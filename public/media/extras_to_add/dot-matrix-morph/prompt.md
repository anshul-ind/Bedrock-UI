# Dot Matrix Morph

Category: Shapes  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: canvas, halftone, morph, shapes, sdf

A 64-column grid of dots that swells into a circle, morphs to a rounded square, then a ring, and back. A warm light band sweeps across.

## Prompt for a coding agent (copy this)

```text
Build "Dot Matrix Morph" as one HTML file, a single <canvas>, no libraries.

What it is: A 64-column grid of dots that swells into a circle, morphs to a rounded square, then a ring, and back. A warm light band sweeps across.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Background: #0b0b0d
- Cool dot: rgb(235,240,255)
- Warm dot: rgb(255,214,160)

Timeline (loop = 5.5 s):
- 0.0 to 1.83 s: Circle morphs into a rounded square.
- 1.83 to 3.67 s: Rounded square morphs into a ring.
- 3.67 to 5.5 s: Ring morphs back into the circle (seamless loop). Easing: cubic in-out.
- Throughout: A diagonal light band sweeps once per loop (cool white to warm cream). A ripple of dot size travels outward twice per loop.

How it is built:
- Each dot samples a signed distance field: circle, rounded box and ring, blended with lerp(distA, distB, ease(f)).
- Dot radius = cell/2 * (0.13 + 0.87 * smoothstep(inside)) * ripple; dots far outside the shape stay tiny so the grid still reads.
- Colour = lerp(cool, warm, band) scaled by brightness k; band = 0.5 + 0.5 cos(TAU * ((x + y) * 0.8 - t/D)).

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- COLS (dot density)
- the three distance functions (add a fourth shape and change m = 3t/D to 4t/D)
- WARM / COOL colours

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 shot on a near-black background. A fine grid of round dots forms a glowing halftone shape in the centre of the frame: a circle, which smoothly morphs into a rounded square, then into a hollow ring, then back to the circle. Dot size encodes the shape: big dots inside, tiny dots outside, giving a halftone edge. A soft diagonal band of warm cream light travels across the dots while the rest stays cool white. Ripples of dot size move outward. No text, no camera movement, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (5.12 MB), poster: `poster.jpg`.
