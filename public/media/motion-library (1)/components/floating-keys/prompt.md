# Floating Keys

Category: Shapes  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: dom, 3d, keycaps, hero

Four glossy 3D keycaps hover under a headline, bob and tilt, and each is pressed once in turn.

## Prompt for a coding agent (copy this)

```text
Build "Floating Keys" as one HTML file, CSS 3D transforms (preserve-3d) driven by render(t), no libraries.

What it is: Four glossy 3D keycaps hover under a headline, bob and tilt, and each is pressed once in turn.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Stage: #fafafa to #dfe2e8
- Light key: #fff to #e6e6ea
- Orange key: #ff7a52 to #f0381c
- Black key: #34343a to #0e0e12

Timeline (loop = 5.5 s):
- 0.0 to 0.9 s: Keys rise into place with overshoot, 120 ms apart.
- 1.0 to 3.8 s: Each key presses down once (0.45 s, 0.7 s apart).
- Throughout: Each key bobs on a sine with its own phase and tilts slightly.
- 5.0 to 5.5 s: Keys fade; blank at the loop point.

How it is built:
- Each key is a 5-face cuboid: top face (the cap) plus four sides placed with rotateY / rotateX and translateZ(w/2).
- The scene has perspective; each key gets translate3d + rotateX/Z/Y from render(t).

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- KEYS array (letter, gradient, side colour)
- key width/height via --w and --h
- press timing

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 website hero on a soft off-white studio background. A bold black headline sits above four glossy 3D keycaps in white, orange-red, black and white, with letters and a heart on top. The keys float, bob and tilt in space over a soft floor shadow, and one after another a key is pressed down and springs back. Clean product-render look, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.34 MB), poster: `poster.jpg`.
