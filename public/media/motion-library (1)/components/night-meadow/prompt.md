# Night Meadow

Category: Backgrounds  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: canvas, night, stars, landscape, hero

A starry dusk over a flowered hillside: stars twinkle, a dotted trail of light rises, warm clouds glow and flowers sway around a tiny seated figure.

## Prompt for a coding agent (copy this)

```text
Build "Night Meadow" as one HTML file, a single <canvas>, no libraries.

What it is: A starry dusk over a flowered hillside: stars twinkle, a dotted trail of light rises, warm clouds glow and flowers sway around a tiny seated figure.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Sky: #0a1230 to #5d7f93
- Clouds: warm peach glow
- Hill: #31471e to #070d09
- Flowers: #f08a2f, #f3d27a, #e9e6dc

Timeline (loop = 5.5 s):
- 0.0 to 5.5 s: Stars twinkle with integer frequencies. 22 dots rise along a thin vertical trail and fade out. Clouds drift +-1.2% of the width. 320 flowers sway by 1.6 px.

How it is built:
- Hill outline = sum of two sines; flowers are placed between the ridge and the bottom with size growing toward the viewer.
- Cloud glow = radial gradient scaled with ctx.scale so it has no hard edge.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- star and flower counts
- palette
- hill function hy()

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 hero image brought to life. A deep blue night sky with hundreds of twinkling stars fades to teal at the horizon; warm peach clouds glow near the skyline. A thin column of glowing dots slowly rises into the sky. A dark green hillside covered in tiny orange flowers sways gently, with a tiny silhouetted figure seated on the ridge. A line of serif text at the top left. Cinematic, calm, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.35 MB), poster: `poster.jpg`.
