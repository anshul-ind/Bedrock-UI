# Mist Hills

Category: Backgrounds  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: canvas, hills, parallax, footer, text

A footer-style scene: soft clouds cross a blue sky, a huge pale word sits between rolling green hill layers that slide at different speeds.

## Prompt for a coding agent (copy this)

```text
Build "Mist Hills" as one HTML file, a single <canvas>, no libraries.

What it is: A footer-style scene: soft clouds cross a blue sky, a huge pale word sits between rolling green hill layers that slide at different speeds.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Sky: #4bb6ee to #cdeefb
- Back hill: #6dba45
- Mid hill: #48a22a
- Front hills: #2f8a22 to #1d6a17
- Word: white at 90%

Timeline (loop = 5.5 s):
- 0.0 to 5.5 s: Clouds drift left to right and wrap. Three hill layers move in alternating directions at 1x, 1x and 2x speed. The word bobs by 1.2% of the height.

How it is built:
- Draw order: sky, clouds, back hill, word, mid hill, front hill, so the word looks tucked between hills.
- Clouds are radial gradients squashed with ctx.scale so they have no hard edges.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- the word (default "meadow")
- hill colours and counts
- cloud positions CL

## Prompt for an AI video tool (text to video)

```text
Locked-off footer scene. A bright blue sky with soft white clouds drifting slowly. Rolling saturated-green hills in three layers slide sideways at different speeds, giving parallax. A huge semi-transparent white lowercase word sits behind the front hills so the hills overlap its lower half. Small dark navigation text at the top. Calm, glossy, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.38 MB), poster: `poster.jpg`.
