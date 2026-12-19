# Dither Drift

Category: Backgrounds  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: canvas, dither, pixel, background, loop

Soft clouds built from square dots, drifting upward on warm paper. Ordered (Bayer) dithering of an animated wave field.

## Prompt for a coding agent (copy this)

```text
Build "Dither Drift" as one HTML file, a single <canvas>, no libraries.

What it is: Soft clouds built from square dots, drifting upward on warm paper. Ordered (Bayer) dithering of an animated wave field.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Paper: #f3eee4
- Ink: #e2461b

Timeline (loop = 5.5 s):
- 0.0 to 5.5 s: Continuous slow drift. Five sine waves, each with a whole-number time multiplier, are summed and domain-warped into a cloud-like density field. The loop is seamless because every wave repeats exactly once per 5.5 s.

How it is built:
- Grid of square dots; cell size = canvas width / 230 (never below 3 device px). Dot = 80% of the cell, centred.
- Density per cell: (field - 0.5) * 2.3 + (y - 0.5) * 0.8 + 0.4. A dot is drawn when density > the 8x8 Bayer value at (x mod 8, y mod 8).
- Field waves are [kx, ky, timeMultiplier, phase, amplitude]; keep timeMultiplier an integer so the loop stays seamless.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- PAPER, INK colours
- cell size divisor (230) for coarser or finer dots
- the density formula for more or less coverage
- WAVES for different cloud shapes

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 shot, no camera movement. Warm cream paper background filled with coarse square-dot dithered clouds in vermilion orange. The cloud mass is dense along the bottom and thins into scattered dots toward the top. Soft shapes slowly billow and drift upward, edges crawling as dots switch on and off in an ordered dither pattern. Single flat ink colour plus paper, no gradients, no text, no people. Calm, hypnotic, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (5.69 MB), poster: `poster.jpg`.
