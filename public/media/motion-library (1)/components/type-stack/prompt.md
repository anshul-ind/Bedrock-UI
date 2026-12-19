# Type Stack

Category: Text animations  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: text, kinetic, typography, asterisk

Three heavy words slide in from alternating sides, an orange asterisk spins in, a caption line draws, then everything slides out.

## Prompt for a coding agent (copy this)

```text
Build "Type Stack" as one HTML file, plain DOM + CSS transforms driven by render(t), no libraries.

What it is: Three heavy words slide in from alternating sides, an orange asterisk spins in, a caption line draws, then everything slides out.

Rules:
- One self-contained file. No external fonts, images, scripts or network requests.
- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.
- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.
- Respect prefers-reduced-motion (draw one still frame instead of animating).
- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.

Look:
- Background: #fbfbf9
- Black: #111
- Orange: #ee4b2b

Timeline (loop = 5.5 s):
- 0.3 to 1.5 s: Lines slide in (ease-out-back), alternating left and right, 220 ms apart.
- 0.9 to 1.6 s: Asterisk pops in and spins a full turn over the loop.
- 1.5 to 2.4 s: Caption rule draws, caption fades in.
- 4.4 to 5.3 s: Lines slide out the opposite way; asterisk, rule and caption fade.

How it is built:
- Each line is an overflow:hidden row with an inner span moved by translateX in percent.
- The asterisk is one SVG of three rounded bars rotated 0, 60 and 120 degrees.

Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.
```

Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).

## Things to change

- the three words
- colours
- font stack (heavy grotesk)

## Prompt for an AI video tool (text to video)

```text
Locked-off 4:3 kinetic typography. Off-white background. Three lines of huge, ultra-heavy uppercase grotesk type stacked tightly: two black, the last in orange. They slide in from alternating sides with a little overshoot. A small orange asterisk above the text pops in and spins. A thin line draws and a tiny caption fades in. Then the lines slide out the other way. Seamless 5.5 second loop.
```

Rendered preview: `video.mp4` (0.20 MB), poster: `poster.jpg`.
