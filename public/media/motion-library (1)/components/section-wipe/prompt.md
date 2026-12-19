# Section Wipe

Category: Transitions  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: dom, transition, clip-path, counter, marquee

Four full-screen sections follow each other with clip-path wipes. Each has a big word, a counting stat, progress dots and a marquee strip.

## Prompt for a coding agent (copy this)

```text
Build "Section Wipe" as one HTML file, plain DOM + clip-path driven by render(t), no libraries.

What it is: Four full-screen sections follow each other with clip-path wipes. Each has a big word, a counting stat, progress dots and a marquee strip.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Scenes: #ee4b2b, #0f1115, #e9e1cd, #2540ff
- Text: black or off-white to match each scene

Timeline (loop = 5.5 s):
- Every 1.375 s: A new section wipes over the old one in 0.6 s (even scenes from the right, odd from the bottom, ease in-out).
- +0.25 s: The big word rises out of a mask.
- +0.2 s: The stat counts up to its number (ease-out, 1 s).
- Throughout: The marquee strip slides left.

How it is built:
- Only the current and previous sections are shown; the current one is on top with an animating clip-path.
- Scene 1 wipes over scene 4 at t = 0, so the loop is seamless.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- SC array (colours, word, number, label)
- WIPE duration
- wipe directions

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 portfolio-style page transitions. Four colour sections (orange, near-black, cream, electric blue) wipe over one another, alternating from right and from bottom. Each has a huge heavy word at the bottom left that rises into place, a large counting number at the top right with a small label, a row of progress dots, and a thin scrolling text marquee along the bottom. Snappy, editorial, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.48 MB), poster: `poster.jpg`.
