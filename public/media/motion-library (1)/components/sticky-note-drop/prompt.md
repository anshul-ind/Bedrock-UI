# Sticky Note Drop

Category: Cards  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: dom, note, bounce, hero

A yellow sticky note drops onto a hero section with a bounce, its message writes in, a paper clip snaps on, a pink note follows, then everything lifts away.

## Prompt for a coding agent (copy this)

```text
Build "Sticky Note Drop" as one HTML file, plain DOM + CSS transforms driven by render(t), no libraries.

What it is: A yellow sticky note drops onto a hero section with a bounce, its message writes in, a paper clip snaps on, a pink note follows, then everything lifts away.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Stage: #f7f9fd to #eaf0f8
- Note: #ffe95c to #ffd83a
- Second note: #ff9fcf to #ff7fb9
- Ink: #141821

Timeline (loop = 5.5 s):
- 0.0 to 0.5 s: Headline and sub-line fade in; the email pill follows.
- 0.35 to 1.15 s: Yellow note falls from above, rotating from 24 to -7 degrees, with a bounce. Its shadow grows and softens as it lands.
- 1.25 to 2.35 s: Message writes in (clip-path reveal from the left). A paper clip drops onto the top-left corner (ease-out-back) at 1.7 s.
- 2.3 to 3.8 s: Small pink note drops at the right, its text writes in.
- 4.55 to 5.2 s: Notes and clip float up and fade; the headline fades. Blank at the loop point.

How it is built:
- bounce(x) is the standard ease-out-bounce; the shadow is a blurred sibling that offsets as the note lands.
- Sizes use --u (1% of a 4:3 stage width).

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- headline and note text
- note colours (--a, --b)
- drop heights and timings in render()

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 shot of a clean light website hero: bold dark headline in the centre, small grey sub-line and a white pill email field with a dark button. A bright yellow sticky note falls from the top of frame, rotating, lands with a small bounce and casts a soft shadow; handwritten text wipes in on it; a metal paper clip drops onto its corner. A smaller pink note drops at the lower right. Finally both notes float upward and vanish. Soft light, no people, seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.15 MB), poster: `poster.jpg`.
