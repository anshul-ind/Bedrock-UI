# Bubble Orbit

Category: Community  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: canvas, circles, cluster, pulse, gradient

A sunflower-packed cluster of 34 glossy gradient circles. Each bobs on a tiny orbit while a pulse ripples outward from the centre.

## Prompt for a coding agent (copy this)

```text
Build "Bubble Orbit" as one HTML file, a single <canvas>, no libraries.

What it is: A sunflower-packed cluster of 34 glossy gradient circles. Each bobs on a tiny orbit while a pulse ripples outward from the centre.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Stage: #f6f4ee to #dedbd1
- Coral: #ff9a8b to #ff5f7e
- Violet: #a18cd1 to #f3b6e8
- Mint: #7cf0b4 to #6fc7f0
- Peach: #ffe0b8 to #fb9f7f
- Sky: #9cc3ff to #c6ecff
- Gold: #f6d365 to #fd9a6a

Timeline (loop = 5.5 s):
- 0.0 to 5.5 s: One outward pulse per loop: scale +14% and a small outward push, travelling from the centre to the edge. Each circle also bobs on a 0.6% radius orbit with its own phase. The whole cluster breathes by 2%. Two dashed guide rings creep around the cluster.

How it is built:
- Circle i sits at angle i * 137.5 degrees (golden angle) and distance SPACING * sqrt(i + 0.5), which packs them like a sunflower.
- Pulse = smoothstep(0.2, 1, sin(p - dist * 14)) with p = TAU * t / D.
- Each circle: linear gradient from its palette pair, soft drop shadow, small white gloss ellipse.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- COUNT and SPACING
- PALETTE pairs
- the 14 in the pulse (wave length) and 0.14 (pulse size)

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 shot on a warm off-white studio background with a soft vignette. Thirty-four glossy gradient circles in coral, violet, mint, peach, sky blue and gold are packed in a sunflower spiral in the middle of the frame. Every circle gently bobs on a tiny orbit; a soft pulse ripples outward from the centre, swelling each circle in turn. Faint dashed rings slowly turn around the cluster. Soft drop shadows, no text, no faces, no camera movement, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.57 MB), poster: `poster.jpg`.
