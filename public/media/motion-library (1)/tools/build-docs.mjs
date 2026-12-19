#!/usr/bin/env node
// Builds, from one table, every component's prompt.md, the combined PROMPTS.md, and library.json.
//   node tools/build-docs.mjs
// Add a component: put its folder in components/, add an entry below, run this again.

import { writeFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const LIB = [
  {
    slug: 'dither-drift',
    title: 'Dither Drift',
    category: 'Backgrounds',
    tags: ['canvas', 'dither', 'pixel', 'background', 'loop'],
    summary: 'Soft clouds built from square dots, drifting upward on warm paper. Ordered (Bayer) dithering of an animated wave field.',
    palette: [['Paper', '#f3eee4'], ['Ink', '#e2461b']],
    stack: 'one HTML file, a single <canvas>, no libraries',
    timeline: [
      ['0.0 to 5.5 s', 'Continuous slow drift. Five sine waves, each with a whole-number time multiplier, are summed and domain-warped into a cloud-like density field. The loop is seamless because every wave repeats exactly once per 5.5 s.'],
    ],
    how: [
      'Grid of square dots; cell size = canvas width / 230 (never below 3 device px). Dot = 80% of the cell, centred.',
      'Density per cell: (field - 0.5) * 2.3 + (y - 0.5) * 0.8 + 0.4. A dot is drawn when density > the 8x8 Bayer value at (x mod 8, y mod 8).',
      'Field waves are [kx, ky, timeMultiplier, phase, amplitude]; keep timeMultiplier an integer so the loop stays seamless.',
    ],
    tweak: ['PAPER, INK colours', 'cell size divisor (230) for coarser or finer dots', 'the density formula for more or less coverage', 'WAVES for different cloud shapes'],
    video: 'Locked-off 4:3 shot, no camera movement. Warm cream paper background filled with coarse square-dot dithered clouds in vermilion orange. The cloud mass is dense along the bottom and thins into scattered dots toward the top. Soft shapes slowly billow and drift upward, edges crawling as dots switch on and off in an ordered dither pattern. Single flat ink colour plus paper, no gradients, no text, no people. Calm, hypnotic, seamless 5.5 second loop.',
  },
  {
    slug: 'marker-highlight',
    title: 'Marker Highlight',
    category: 'Text animations',
    tags: ['text', 'highlight', 'reveal', 'serif', 'quote'],
    summary: 'A sentence rises in word by word, then three key words get a marker-pen highlight that sweeps in and wipes out.',
    palette: [['Background', '#0e0d12'], ['Text', '#f4f1ea'], ['Lime', '#c8f169'], ['Pink', '#ff8fc8'], ['Sky', '#7fd4ff']],
    stack: 'one HTML file, plain DOM + CSS transforms driven by a render(t) function, no libraries',
    timeline: [
      ['0.05 to 0.65 s', 'Small uppercase eyebrow line fades in.'],
      ['0.2 to ~1.6 s', 'Words rise 0.5em and fade in, staggered 55 ms apart (ease-out cubic, 550 ms each).'],
      ['2.0 / 2.7 / 3.4 s', 'The three highlighted words get a marker bar that scales from the left in 550 ms (ease-out). The word colour flips from off-white to near-black as the bar covers it.'],
      ['4.55 s onward', 'Bars retract to the right, 100 ms apart, 450 ms each (ease-in cubic).'],
      ['4.9 to 5.4 s', 'Everything fades out so the loop restarts from a blank stage.'],
    ],
    how: [
      'The sentence is one string: wrap a word as [word:colour] to highlight it, for example [notice:lime].',
      'Each word is a span with an inner span (animated) and, for highlighted words, an absolutely positioned <i> bar behind the text (transform: scaleX).',
      'All motion is computed from t in render(t); nothing relies on CSS animations, so a video capture is exact.',
    ],
    tweak: ['TEXT string and COLORS map', 'HIGHLIGHT_START / HIGHLIGHT_GAP / HIGHLIGHT_GROW timings', 'font stack (serif here) and size (6.4 units)'],
    video: 'Locked-off 4:3 shot of a near-black stage with a faint lighter vignette. A short serif sentence, centred in three lines, rises into place word by word. Then three words in turn get a thick marker-pen highlight sweeping left to right behind them: acid lime, candy pink, sky blue; the highlighted words turn dark. After a beat the highlights wipe off to the right and the whole sentence fades to black. Crisp type, no camera movement, no other graphics, seamless 5.5 second loop.',
  },
  {
    slug: 'dot-matrix-morph',
    title: 'Dot Matrix Morph',
    category: 'Shapes',
    tags: ['canvas', 'halftone', 'morph', 'shapes', 'sdf'],
    summary: 'A 64-column grid of dots that swells into a circle, morphs to a rounded square, then a ring, and back. A warm light band sweeps across.',
    palette: [['Background', '#0b0b0d'], ['Cool dot', 'rgb(235,240,255)'], ['Warm dot', 'rgb(255,214,160)']],
    stack: 'one HTML file, a single <canvas>, no libraries',
    timeline: [
      ['0.0 to 1.83 s', 'Circle morphs into a rounded square.'],
      ['1.83 to 3.67 s', 'Rounded square morphs into a ring.'],
      ['3.67 to 5.5 s', 'Ring morphs back into the circle (seamless loop). Easing: cubic in-out.'],
      ['Throughout', 'A diagonal light band sweeps once per loop (cool white to warm cream). A ripple of dot size travels outward twice per loop.'],
    ],
    how: [
      'Each dot samples a signed distance field: circle, rounded box and ring, blended with lerp(distA, distB, ease(f)).',
      'Dot radius = cell/2 * (0.13 + 0.87 * smoothstep(inside)) * ripple; dots far outside the shape stay tiny so the grid still reads.',
      'Colour = lerp(cool, warm, band) scaled by brightness k; band = 0.5 + 0.5 cos(TAU * ((x + y) * 0.8 - t/D)).',
    ],
    tweak: ['COLS (dot density)', 'the three distance functions (add a fourth shape and change m = 3t/D to 4t/D)', 'WARM / COOL colours'],
    video: 'Locked-off 4:3 shot on a near-black background. A fine grid of round dots forms a glowing halftone shape in the centre of the frame: a circle, which smoothly morphs into a rounded square, then into a hollow ring, then back to the circle. Dot size encodes the shape: big dots inside, tiny dots outside, giving a halftone edge. A soft diagonal band of warm cream light travels across the dots while the rest stays cool white. Ripples of dot size move outward. No text, no camera movement, seamless 5.5 second loop.',
  },
  {
    slug: 'bubble-orbit',
    title: 'Bubble Orbit',
    category: 'Community',
    tags: ['canvas', 'circles', 'cluster', 'pulse', 'gradient'],
    summary: 'A sunflower-packed cluster of 34 glossy gradient circles. Each bobs on a tiny orbit while a pulse ripples outward from the centre.',
    palette: [['Stage', '#f6f4ee to #dedbd1'], ['Coral', '#ff9a8b to #ff5f7e'], ['Violet', '#a18cd1 to #f3b6e8'], ['Mint', '#7cf0b4 to #6fc7f0'], ['Peach', '#ffe0b8 to #fb9f7f'], ['Sky', '#9cc3ff to #c6ecff'], ['Gold', '#f6d365 to #fd9a6a']],
    stack: 'one HTML file, a single <canvas>, no libraries',
    timeline: [
      ['0.0 to 5.5 s', 'One outward pulse per loop: scale +14% and a small outward push, travelling from the centre to the edge. Each circle also bobs on a 0.6% radius orbit with its own phase. The whole cluster breathes by 2%. Two dashed guide rings creep around the cluster.'],
    ],
    how: [
      'Circle i sits at angle i * 137.5 degrees (golden angle) and distance SPACING * sqrt(i + 0.5), which packs them like a sunflower.',
      'Pulse = smoothstep(0.2, 1, sin(p - dist * 14)) with p = TAU * t / D.',
      'Each circle: linear gradient from its palette pair, soft drop shadow, small white gloss ellipse.',
    ],
    tweak: ['COUNT and SPACING', 'PALETTE pairs', 'the 14 in the pulse (wave length) and 0.14 (pulse size)'],
    video: 'Locked-off 4:3 shot on a warm off-white studio background with a soft vignette. Thirty-four glossy gradient circles in coral, violet, mint, peach, sky blue and gold are packed in a sunflower spiral in the middle of the frame. Every circle gently bobs on a tiny orbit; a soft pulse ripples outward from the centre, swelling each circle in turn. Faint dashed rings slowly turn around the cluster. Soft drop shadows, no text, no faces, no camera movement, seamless 5.5 second loop.',
  },
  {
    slug: 'card-fan',
    title: 'Card Fan',
    category: 'Cards',
    tags: ['cards', 'fan', 'deck', 'dom', 'transform'],
    summary: 'A stack of seven abstract cards fans open from one pivot, a lift wave passes along the fan, then the deck closes again.',
    palette: [['Stage', '#f5f7fb to #e5e9f1'], ['Card art', 'orange, blue stripes, yellow, pink conic, mint, black/red split, violet ring'], ['Chips', '#4d6bff and #12b886']],
    stack: 'one HTML file, plain DOM + CSS transforms driven by a render(t) function, no libraries',
    timeline: [
      ['0.0 to 0.5 s', 'Closed deck, cards offset by a few pixels so the stack has depth.'],
      ['0.5 to ~1.7 s', 'Fan opens from the centre card outward (50 ms stagger, ease-out-back with a small overshoot), 13.5 degrees between cards.'],
      ['1.3 to 2.0 s', 'Two name chips pop in above the fan.'],
      ['1.95 to 3.6 s', 'A lift wave travels along the fan: each card rises 2.4 units and scales 5% for 450 ms, 200 ms after its neighbour.'],
      ['3.5 to 3.95 s', 'Chips fade out.'],
      ['3.75 to ~4.9 s', 'Deck closes (cubic in-out, 40 ms stagger). Held closed until 5.5 s, so the loop is seamless.'],
    ],
    how: [
      'Each card is absolutely positioned with transform-origin at its bottom centre, so rotate() fans it around one shared pivot.',
      'transform = translate(dx, dy) rotate(angle) translateY(-lift) scale(s); everything is computed from t.',
      'Card art is plain CSS gradients (no images). Sizes use a --u unit = 1% of a 4:3 stage width, so the component scales with the frame.',
    ],
    tweak: ['ARTS (card faces, any CSS background)', 'SPREAD (degrees between cards)', 'timings in render()', 'chip text'],
    video: 'Locked-off 4:3 shot on a pale grey-blue studio background with a soft floor shadow. A stack of seven abstract gradient cards, in orange, blue stripes, yellow, pink, mint, black and red, and violet, sits closed in the lower middle. The stack fans open around one pivot with a small overshoot, two small name bubbles pop in above it, a wave of lift travels across the fan card by card, then the fan folds back into the stack. Clean soft shadows, no text except tiny card numbers and the bubbles, no camera movement, seamless 5.5 second loop.',
  },
  {
    slug: 'sticky-note-drop', title: 'Sticky Note Drop', category: 'Cards', tags: ['dom', 'note', 'bounce', 'hero'],
    summary: 'A yellow sticky note drops onto a hero section with a bounce, its message writes in, a paper clip snaps on, a pink note follows, then everything lifts away.',
    palette: [['Stage', '#f7f9fd to #eaf0f8'], ['Note', '#ffe95c to #ffd83a'], ['Second note', '#ff9fcf to #ff7fb9'], ['Ink', '#141821']],
    stack: 'one HTML file, plain DOM + CSS transforms driven by render(t), no libraries',
    timeline: [['0.0 to 0.5 s', 'Headline and sub-line fade in; the email pill follows.'], ['0.35 to 1.15 s', 'Yellow note falls from above, rotating from 24 to -7 degrees, with a bounce. Its shadow grows and softens as it lands.'], ['1.25 to 2.35 s', 'Message writes in (clip-path reveal from the left). A paper clip drops onto the top-left corner (ease-out-back) at 1.7 s.'], ['2.3 to 3.8 s', 'Small pink note drops at the right, its text writes in.'], ['4.55 to 5.2 s', 'Notes and clip float up and fade; the headline fades. Blank at the loop point.']],
    how: ['bounce(x) is the standard ease-out-bounce; the shadow is a blurred sibling that offsets as the note lands.', 'Sizes use --u (1% of a 4:3 stage width).'],
    tweak: ['headline and note text', 'note colours (--a, --b)', 'drop heights and timings in render()'],
    video: 'Locked-off 4:3 shot of a clean light website hero: bold dark headline in the centre, small grey sub-line and a white pill email field with a dark button. A bright yellow sticky note falls from the top of frame, rotating, lands with a small bounce and casts a soft shadow; handwritten text wipes in on it; a metal paper clip drops onto its corner. A smaller pink note drops at the lower right. Finally both notes float upward and vanish. Soft light, no people, seamless 5.5 second loop.',
  },
  {
    slug: 'speed-streaks', title: 'Speed Streaks', category: 'Backgrounds', tags: ['canvas', 'speed', 'streaks', 'poster'],
    summary: 'Ink streaks rush outward from a pale sun on a red field while a small abstract pod banks and vibrates in the foreground.',
    palette: [['Field', '#e5132a'], ['Ink', '#12171a'], ['Sun and stripe', '#f6ecc9'], ['Dark red', '#7a0b18']],
    stack: 'one HTML file, a single <canvas>, no libraries',
    timeline: [['0.0 to 5.5 s', 'Each of 300 streaks has an integer speed (1 to 3 laps per loop), so the pattern repeats exactly. Streaks start as hairlines near the vanishing point and grow thicker and longer as they reach the edge. The pod vibrates twice per loop and banks gently.']],
    how: ['Streak position p = fract(p0 + n * t/D); radius = R * p^2.3 for perspective-like acceleration; length grows with p.', 'Pod is drawn with canvas paths only: a rounded capsule, a cream and red stripe, two wheels.'],
    tweak: ['streak count (300) and speeds', 'colours', 'the pod shape in render()'],
    video: 'Locked-off 4:3 poster-style shot. Flat vermilion red background, a large pale cream sun behind the centre, and hundreds of black and dark-teal ink streaks radiating outward from it, speeding toward the edges like a hyperspace tunnel. In the lower middle a small black abstract capsule vehicle with a cream stripe vibrates and leans, throwing a hard shadow. Flat screen-print look, a few ink specks, tiny caption text at the top left, seamless 5.5 second loop.',
  },
  {
    slug: 'calm-horizon', title: 'Calm Horizon', category: 'Backgrounds', tags: ['canvas', 'landscape', 'parallax', 'reflection'],
    summary: 'Layered red dunes drift under a teal sky; a lone tree sways and reflects in dark water, with tiny ripples and a small walker.',
    palette: [['Sky', '#2a5865 to #4b8794'], ['Dunes', '#a82c2e, #c93a38, #e24b45, #f4635b'], ['Ground', '#f2ecda'], ['Water', '#2a3e52 to #0b1620'], ['Tree', '#2b5668, #3a7082']],
    stack: 'one HTML file, a single <canvas>, no libraries',
    timeline: [['0.0 to 5.5 s', 'Four dune layers slide in alternating directions (each by exactly one wave cycle per loop). The tree canopy sways +-1.2% of the width. Ripple lines slide sideways at two speeds. The small walker sways.']],
    how: ['Each dune is a sum of two sines; phase = +-TAU * t/D keeps the loop seamless.', 'The reflection is the same tree drawn upside down at 50% alpha, clipped to the water.'],
    tweak: ['dune colours', 'tree canopy seed and size', 'water height'],
    video: 'Locked-off minimalist landscape. Teal sky, four overlapping layers of coral-red dunes that slowly slide sideways in opposite directions, a cream shoreline, and dark navy water. A single small tree with a round dark-teal canopy stands in the centre, swaying a little, with a soft mirror reflection in the water and fine horizontal ripples gliding across. A tiny figure stands far to the left. Calm, serene, seamless 5.5 second loop.',
  },
  {
    slug: 'mist-hills', title: 'Mist Hills', category: 'Backgrounds', tags: ['canvas', 'hills', 'parallax', 'footer', 'text'],
    summary: 'A footer-style scene: soft clouds cross a blue sky, a huge pale word sits between rolling green hill layers that slide at different speeds.',
    palette: [['Sky', '#4bb6ee to #cdeefb'], ['Back hill', '#6dba45'], ['Mid hill', '#48a22a'], ['Front hills', '#2f8a22 to #1d6a17'], ['Word', 'white at 90%']],
    stack: 'one HTML file, a single <canvas>, no libraries',
    timeline: [['0.0 to 5.5 s', 'Clouds drift left to right and wrap. Three hill layers move in alternating directions at 1x, 1x and 2x speed. The word bobs by 1.2% of the height.']],
    how: ['Draw order: sky, clouds, back hill, word, mid hill, front hill, so the word looks tucked between hills.', 'Clouds are radial gradients squashed with ctx.scale so they have no hard edges.'],
    tweak: ['the word (default "meadow")', 'hill colours and counts', 'cloud positions CL'],
    video: 'Locked-off footer scene. A bright blue sky with soft white clouds drifting slowly. Rolling saturated-green hills in three layers slide sideways at different speeds, giving parallax. A huge semi-transparent white lowercase word sits behind the front hills so the hills overlap its lower half. Small dark navigation text at the top. Calm, glossy, seamless 5.5 second loop.',
  },
  {
    slug: 'floating-keys', title: 'Floating Keys', category: 'Shapes', tags: ['dom', '3d', 'keycaps', 'hero'],
    summary: 'Four glossy 3D keycaps hover under a headline, bob and tilt, and each is pressed once in turn.',
    palette: [['Stage', '#fafafa to #dfe2e8'], ['Light key', '#fff to #e6e6ea'], ['Orange key', '#ff7a52 to #f0381c'], ['Black key', '#34343a to #0e0e12']],
    stack: 'one HTML file, CSS 3D transforms (preserve-3d) driven by render(t), no libraries',
    timeline: [['0.0 to 0.9 s', 'Keys rise into place with overshoot, 120 ms apart.'], ['1.0 to 3.8 s', 'Each key presses down once (0.45 s, 0.7 s apart).'], ['Throughout', 'Each key bobs on a sine with its own phase and tilts slightly.'], ['5.0 to 5.5 s', 'Keys fade; blank at the loop point.']],
    how: ['Each key is a 5-face cuboid: top face (the cap) plus four sides placed with rotateY / rotateX and translateZ(w/2).', 'The scene has perspective; each key gets translate3d + rotateX/Z/Y from render(t).'],
    tweak: ['KEYS array (letter, gradient, side colour)', 'key width/height via --w and --h', 'press timing'],
    video: 'Locked-off 4:3 website hero on a soft off-white studio background. A bold black headline sits above four glossy 3D keycaps in white, orange-red, black and white, with letters and a heart on top. The keys float, bob and tilt in space over a soft floor shadow, and one after another a key is pressed down and springs back. Clean product-render look, seamless 5.5 second loop.',
  },
  {
    slug: 'type-stack', title: 'Type Stack', category: 'Text animations', tags: ['text', 'kinetic', 'typography', 'asterisk'],
    summary: 'Three heavy words slide in from alternating sides, an orange asterisk spins in, a caption line draws, then everything slides out.',
    palette: [['Background', '#fbfbf9'], ['Black', '#111'], ['Orange', '#ee4b2b']],
    stack: 'one HTML file, plain DOM + CSS transforms driven by render(t), no libraries',
    timeline: [['0.3 to 1.5 s', 'Lines slide in (ease-out-back), alternating left and right, 220 ms apart.'], ['0.9 to 1.6 s', 'Asterisk pops in and spins a full turn over the loop.'], ['1.5 to 2.4 s', 'Caption rule draws, caption fades in.'], ['4.4 to 5.3 s', 'Lines slide out the opposite way; asterisk, rule and caption fade.']],
    how: ['Each line is an overflow:hidden row with an inner span moved by translateX in percent.', 'The asterisk is one SVG of three rounded bars rotated 0, 60 and 120 degrees.'],
    tweak: ['the three words', 'colours', 'font stack (heavy grotesk)'],
    video: 'Locked-off 4:3 kinetic typography. Off-white background. Three lines of huge, ultra-heavy uppercase grotesk type stacked tightly: two black, the last in orange. They slide in from alternating sides with a little overshoot. A small orange asterisk above the text pops in and spins. A thin line draws and a tiny caption fades in. Then the lines slide out the other way. Seamless 5.5 second loop.',
  },
  {
    slug: 'wire-reach', title: 'Wire Reach', category: 'Shapes', tags: ['canvas', '3d', 'wireframe', 'spark'],
    summary: 'Two wireframe fingers, one orange and one pale, reach toward each other until a spark of light flares between them, then part.',
    palette: [['Background', '#16181b'], ['Left wire', '#ee7a55'], ['Right wire', '#f1d6c4'], ['Spark', '#ffebd2 to #ff8c5a']],
    stack: 'one HTML file, a single <canvas> with hand-written 3D projection, no libraries',
    timeline: [['0.0 s', 'Fingers apart at the frame edges.'], ['0.0 to 2.75 s', 'They approach (cosine ease). The spark starts at 82% closeness.'], ['2.75 s', 'Tips touch; glow and 22 rays peak.'], ['2.75 to 5.5 s', 'They part again, seamless.']],
    how: ['Each finger = 18 rings x 14 points with a tapering radius; draw ring polylines and lengthwise lines.', 'project(): rotate about Y, then perspective f = H*0.95/z.'],
    tweak: ['ring and segment counts', 'finger curve in finger()', 'colours and glow size'],
    video: 'Locked-off 4:3 dark scene with a few faint stars. Two glowing wireframe mesh fingers, one orange and one pale cream, enter from the left and right edges and slowly reach toward each other with a slight 3D turn. When their tips almost touch, a warm radial flare with thin rays bursts between them, then they drift apart. Thin neon wire lines, no skin, no text, seamless 5.5 second loop.',
  },
  {
    slug: 'tilted-gallery', title: 'Tilted Gallery', category: 'Cards', tags: ['dom', 'marquee', 'gallery', 'tilt'],
    summary: 'Three rows of abstract cards scroll in opposite directions on a tilted plane behind a centred title and button.',
    palette: [['Background', '#1b1b20 to #0b0b0d'], ['Cards', 'eight CSS gradient faces: orange, navy, gold cone, cream/black split, sun, teal stripes, steel, dusk'], ['Text', '#f5f1e8']],
    stack: 'one HTML file, plain DOM + CSS transforms driven by render(t), no libraries',
    timeline: [['0.0 to 5.5 s', 'Row 1 and 3 move left, row 2 moves right. Each row travels exactly the width of its repeating 4-card pattern (76 units), so the loop is seamless.']],
    how: ['Rows hold 24 cards (the 4-card pattern repeated 6 times); translateX = -(t/D) * 4 * pitch.', 'The whole plane is rotated -12 degrees; a radial dark patch behind the text keeps it readable.'],
    tweak: ['ARTS list (replace with real images via background-image)', 'tilt angle', 'row count and speed (loops per 5.5 s)'],
    video: 'Locked-off 4:3 dark gallery landing. Three rows of rounded abstract gradient cards (orange, navy, gold, cream, teal stripes, dusk purple) on a plane tilted about 12 degrees. The rows glide in alternating directions in a perfect loop. A centred white headline with one italic serif phrase and a frosted pill button sits on a dark soft glow. Seamless 5.5 second loop.',
  },
  {
    slug: 'section-wipe', title: 'Section Wipe', category: 'Transitions', tags: ['dom', 'transition', 'clip-path', 'counter', 'marquee'],
    summary: 'Four full-screen sections follow each other with clip-path wipes. Each has a big word, a counting stat, progress dots and a marquee strip.',
    palette: [['Scenes', '#ee4b2b, #0f1115, #e9e1cd, #2540ff'], ['Text', 'black or off-white to match each scene']],
    stack: 'one HTML file, plain DOM + clip-path driven by render(t), no libraries',
    timeline: [['Every 1.375 s', 'A new section wipes over the old one in 0.6 s (even scenes from the right, odd from the bottom, ease in-out).'], ['+0.25 s', 'The big word rises out of a mask.'], ['+0.2 s', 'The stat counts up to its number (ease-out, 1 s).'], ['Throughout', 'The marquee strip slides left.']],
    how: ['Only the current and previous sections are shown; the current one is on top with an animating clip-path.', 'Scene 1 wipes over scene 4 at t = 0, so the loop is seamless.'],
    tweak: ['SC array (colours, word, number, label)', 'WIPE duration', 'wipe directions'],
    video: 'Locked-off 4:3 portfolio-style page transitions. Four colour sections (orange, near-black, cream, electric blue) wipe over one another, alternating from right and from bottom. Each has a huge heavy word at the bottom left that rises into place, a large counting number at the top right with a small label, a row of progress dots, and a thin scrolling text marquee along the bottom. Snappy, editorial, seamless 5.5 second loop.',
  },
  {
    slug: 'night-meadow', title: 'Night Meadow', category: 'Backgrounds', tags: ['canvas', 'night', 'stars', 'landscape', 'hero'],
    summary: 'A starry dusk over a flowered hillside: stars twinkle, a dotted trail of light rises, warm clouds glow and flowers sway around a tiny seated figure.',
    palette: [['Sky', '#0a1230 to #5d7f93'], ['Clouds', 'warm peach glow'], ['Hill', '#31471e to #070d09'], ['Flowers', '#f08a2f, #f3d27a, #e9e6dc']],
    stack: 'one HTML file, a single <canvas>, no libraries',
    timeline: [['0.0 to 5.5 s', 'Stars twinkle with integer frequencies. 22 dots rise along a thin vertical trail and fade out. Clouds drift +-1.2% of the width. 320 flowers sway by 1.6 px.']],
    how: ['Hill outline = sum of two sines; flowers are placed between the ridge and the bottom with size growing toward the viewer.', 'Cloud glow = radial gradient scaled with ctx.scale so it has no hard edge.'],
    tweak: ['star and flower counts', 'palette', 'hill function hy()'],
    video: 'Locked-off 4:3 hero image brought to life. A deep blue night sky with hundreds of twinkling stars fades to teal at the horizon; warm peach clouds glow near the skyline. A thin column of glowing dots slowly rises into the sky. A dark green hillside covered in tiny orange flowers sways gently, with a tiny silhouetted figure seated on the ridge. A line of serif text at the top left. Cinematic, calm, seamless 5.5 second loop.',
  },
];

const fmt = (n) => (n / 1024 / 1024).toFixed(2) + ' MB';
const out = [];
const manifest = [];

for (const c of LIB) {
  const dir = path.join(root, 'components', c.slug);
  const hasVideo = existsSync(path.join(dir, 'video.mp4'));
  const body = [
    `# ${c.title}`,
    '',
    `Category: ${c.category}  |  Loop: 5.5 s  |  Stage: 4:3 (rendered at 1440 x 1080, 30 fps)  |  Tags: ${c.tags.join(', ')}`,
    '',
    c.summary,
    '',
    '## Prompt for a coding agent (copy this)',
    '',
    '```text',
    `Build "${c.title}" as ${c.stack}.`,
    '',
    `What it is: ${c.summary}`,
    '',
    'Rules:',
    '- One self-contained file. No external fonts, images, scripts or network requests.',
    '- Define const D = 5.5 (loop length in seconds) and a pure function render(t) that draws the exact frame for time t. The animation must be a pure function of t, so it loops seamlessly and can be captured frame by frame.',
    '- Expose window.__duration = D and window.__render = (t) => render(t mod D). If the URL has ?capture, do not start the animation loop; otherwise drive render() with requestAnimationFrame.',
    '- Respect prefers-reduced-motion (draw one still frame instead of animating).',
    '- Fill the viewport at any size; design for a 4:3 stage; resize cleanly.',
    '',
    'Look:',
    ...c.palette.map(([n, v]) => `- ${n}: ${v}`),
    '',
    'Timeline (loop = 5.5 s):',
    ...c.timeline.map(([w, d]) => `- ${w}: ${d}`),
    '',
    'How it is built:',
    ...c.how.map((h) => `- ${h}`),
    '',
    'Acceptance: frame at t = 0 and t = 5.5 are identical, no console errors, no dependencies.',
    '```',
    '',
    'Reference implementation: `index.html` in this folder (copy it, or paste it into any framework or an iframe).',
    '',
    '## Things to change',
    '',
    ...c.tweak.map((t) => `- ${t}`),
    '',
    '## Prompt for an AI video tool (text to video)',
    '',
    '```text',
    c.video,
    '```',
    '',
    `Rendered preview: \`video.mp4\` (${hasVideo ? fmt(statSync(path.join(dir, 'video.mp4')).size) : 'not rendered yet'}), poster: \`poster.jpg\`.`,
    '',
  ].join('\n');
  writeFileSync(path.join(dir, 'prompt.md'), body);
  out.push(body);
  manifest.push({
    slug: c.slug,
    title: c.title,
    category: c.category,
    tags: c.tags,
    summary: c.summary,
    durationSeconds: 5.5,
    aspect: '4:3',
    files: { code: `components/${c.slug}/index.html`, video: `components/${c.slug}/video.mp4`, poster: `components/${c.slug}/poster.jpg`, prompt: `components/${c.slug}/prompt.md` },
  });
}

const toc = LIB.map((c, i) => `${i + 1}. ${c.title} (${c.category}): components/${c.slug}/`).join('\n');
writeFileSync(
  path.join(root, 'PROMPTS.md'),
  `# All design, animation and video prompts\n\nEach entry has two prompts: one for a coding agent that rebuilds the component, one for an AI video tool. The reference code is in each component's folder.\n\n${toc}\n\n---\n\n${out.join('\n---\n\n')}`,
);
writeFileSync(path.join(root, 'library.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`wrote PROMPTS.md, library.json and ${LIB.length} prompt.md files`);
