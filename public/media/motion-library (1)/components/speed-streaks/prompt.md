# Speed Streaks

Category: Backgrounds  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: canvas, speed, streaks, poster

Ink streaks rush outward from a pale sun on a red field while a small abstract pod banks and vibrates in the foreground.

## Prompt for a coding agent (copy this)

```text
Build "Speed Streaks" as one HTML file, a single <canvas>, no libraries.

What it is: Ink streaks rush outward from a pale sun on a red field while a small abstract pod banks and vibrates in the foreground.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Field: #e5132a
- Ink: #12171a
- Sun and stripe: #f6ecc9
- Dark red: #7a0b18

Timeline (loop = 5.5 s):
- 0.0 to 5.5 s: Each of 300 streaks has an integer speed (1 to 3 laps per loop), so the pattern repeats exactly. Streaks start as hairlines near the vanishing point and grow thicker and longer as they reach the edge. The pod vibrates twice per loop and banks gently.

How it is built:
- Streak position p = fract(p0 + n * t/D); radius = R * p^2.3 for perspective-like acceleration; length grows with p.
- Pod is drawn with canvas paths only: a rounded capsule, a cream and red stripe, two wheels.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- streak count (300) and speeds
- colours
- the pod shape in render()

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 poster-style shot. Flat vermilion red background, a large pale cream sun behind the centre, and hundreds of black and dark-teal ink streaks radiating outward from it, speeding toward the edges like a hyperspace tunnel. In the lower middle a small black abstract capsule vehicle with a cream stripe vibrates and leans, throwing a hard shadow. Flat screen-print look, a few ink specks, tiny caption text at the top left, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (3.38 MB), poster: `poster.jpg`.
