# Marker Highlight

Category: Text animations  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: text, highlight, reveal, serif, quote

A sentence rises in word by word, then three key words get a marker-pen highlight that sweeps in and wipes out.

## Prompt for a coding agent (copy this)

```text
Build "Marker Highlight" as one HTML file, plain DOM + CSS transforms driven by a render(t) function, no libraries.

What it is: A sentence rises in word by word, then three key words get a marker-pen highlight that sweeps in and wipes out.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Background: #0e0d12
- Text: #f4f1ea
- Lime: #c8f169
- Pink: #ff8fc8
- Sky: #7fd4ff

Timeline (loop = 5.5 s):
- 0.05 to 0.65 s: Small uppercase eyebrow line fades in.
- 0.2 to ~1.6 s: Words rise 0.5em and fade in, staggered 55 ms apart (ease-out cubic, 550 ms each).
- 2.0 / 2.7 / 3.4 s: The three highlighted words get a marker bar that scales from the left in 550 ms (ease-out). The word colour flips from off-white to near-black as the bar covers it.
- 4.55 s onward: Bars retract to the right, 100 ms apart, 450 ms each (ease-in cubic).
- 4.9 to 5.4 s: Everything fades out so the loop restarts from a blank stage.

How it is built:
- The sentence is one string: wrap a word as [word:colour] to highlight it, for example [notice:lime].
- Each word is a span with an inner span (animated) and, for highlighted words, an absolutely positioned <i> bar behind the text (transform: scaleX).
- All motion is computed from t in render(t); nothing relies on CSS animations, so a video capture is exact.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- TEXT string and COLORS map
- HIGHLIGHT_START / HIGHLIGHT_GAP / HIGHLIGHT_GROW timings
- font stack (serif here) and size (6.4 units)

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 shot of a near-black stage with a faint lighter vignette. A short serif sentence, centred in three lines, rises into place word by word. Then three words in turn get a thick marker-pen highlight sweeping left to right behind them: acid lime, candy pink, sky blue; the highlighted words turn dark. After a beat the highlights wipe off to the right and the whole sentence fades to black. Crisp type, no camera movement, no other graphics, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.18 MB), poster: `poster.jpg`.
