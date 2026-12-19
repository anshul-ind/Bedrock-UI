# Wire Reach

Category: Shapes  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: canvas, 3d, wireframe, spark

Two wireframe fingers, one orange and one pale, reach toward each other until a spark of light flares between them, then part.

## Prompt for a coding agent (copy this)

```text
Build "Wire Reach" as one HTML file, a single <canvas> with hand-written 3D projection, no libraries.

What it is: Two wireframe fingers, one orange and one pale, reach toward each other until a spark of light flares between them, then part.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Background: #16181b
- Left wire: #ee7a55
- Right wire: #f1d6c4
- Spark: #ffebd2 to #ff8c5a

Timeline (loop = 5.5 s):
- 0.0 s: Fingers apart at the frame edges.
- 0.0 to 2.75 s: They approach (cosine ease). The spark starts at 82% closeness.
- 2.75 s: Tips touch; glow and 22 rays peak.
- 2.75 to 5.5 s: They part again, seamless.

How it is built:
- Each finger = 18 rings x 14 points with a tapering radius; draw ring polylines and lengthwise lines.
- project(): rotate about Y, then perspective f = H*0.95/z.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- ring and segment counts
- finger curve in finger()
- colours and glow size

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 dark scene with a few faint stars. Two glowing wireframe mesh fingers, one orange and one pale cream, enter from the left and right edges and slowly reach toward each other with a slight 3D turn. When their tips almost touch, a warm radial flare with thin rays bursts between them, then they drift apart. Thin neon wire lines, no skin, no text, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (2.05 MB), poster: `poster.jpg`.
