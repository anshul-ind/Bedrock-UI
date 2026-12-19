# Calm Horizon

Category: Backgrounds  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: canvas, landscape, parallax, reflection

Layered red dunes drift under a teal sky; a lone tree sways and reflects in dark water, with tiny ripples and a small walker.

## Prompt for a coding agent (copy this)

```text
Build "Calm Horizon" as one HTML file, a single <canvas>, no libraries.

What it is: Layered red dunes drift under a teal sky; a lone tree sways and reflects in dark water, with tiny ripples and a small walker.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Sky: #2a5865 to #4b8794
- Dunes: #a82c2e, #c93a38, #e24b45, #f4635b
- Ground: #f2ecda
- Water: #2a3e52 to #0b1620
- Tree: #2b5668, #3a7082

Timeline (loop = 5.5 s):
- 0.0 to 5.5 s: Four dune layers slide in alternating directions (each by exactly one wave cycle per loop). The tree canopy sways +-1.2% of the width. Ripple lines slide sideways at two speeds. The small walker sways.

How it is built:
- Each dune is a sum of two sines; phase = +-TAU * t/D keeps the loop seamless.
- The reflection is the same tree drawn upside down at 50% alpha, clipped to the water.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- dune colours
- tree canopy seed and size
- water height

## Prompt for an AI video tool (text to video)

```text
Locked-off minimalist landscape. Teal sky, four overlapping layers of coral-red dunes that slowly slide sideways in opposite directions, a cream shoreline, and dark navy water. A single small tree with a round dark-teal canopy stands in the centre, swaying a little, with a soft mirror reflection in the water and fine horizontal ripples gliding across. A tiny figure stands far to the left. Calm, serene, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.32 MB), poster: `poster.jpg`.
