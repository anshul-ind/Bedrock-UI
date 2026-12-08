# Dot matrix loader

## 1. Goal and visual summary
A five by five grid of dots that lights up in patterns while an AI thinks: rings, a spiral, a scan, a wave, writing and sparks. CSS only. Category: Status (compact component).

## 2. Stack and pinned versions
- React: 19.x or plain HTML/CSS
- Styling: Vanilla CSS with scoped `--dh-*` / `--c-*` CSS variables (no Tailwind or UI kit required)
- Dependencies: none

## 3. Design tokens (verbatim)
```css
--c-surface: #ffffff; /* dark stage: white component; light stage: #101114 */
--c-ink: #0b0c10;     /* dark stage: dark ink; light stage: #ffffff */
--c-line: rgba(11, 12, 16, 0.14);
--dh-accent: #7dffb2;
```

## 4. Typography
- UI font: `Inter Tight`, system-ui, sans-serif (weights 400, 500, 600, 700)
- Sizing: `em`-based scaling relative to container `font-size`

## 5. Structure
```html
<div class="dh-matrix-set">
  <span class="dh-matrix" data-kind="think" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="spiral" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="scan" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="wave" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="write" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="spark" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
</div>
```

## 6. Styles and motion
```css
/* Twenty-five dots. Each one knows its column (--x), its row (--y) and its place along
   a spiral (--s); a pattern is nothing more than a rule for when each dot lights up.
   Only opacity and size change, which a browser can animate without redrawing anything. */
.dh-matrix {
  --dh-matrix-colour: var(--dh-accent, #2563ff);
  --dh-matrix-time: 1.6s;
  display: inline-grid;
  grid-template-columns: repeat(5, 0.3em);
  gap: 0.2em;
}
.dh-matrix i {
  width: 0.3em;
  height: 0.3em;
  border-radius: 50%;
  background: var(--dh-matrix-colour);
  opacity: 0.16;
  transform: scale(0.72);
  animation: dh-matrix-on var(--dh-matrix-time) cubic-bezier(0.4, 0, 0.2, 1) infinite;
  /* Counted back from the start, so the pattern is already running when it appears. */
  animation-delay: calc(var(--dh-matrix-wait, 0s) - var(--dh-matrix-time) * 2);
}
@keyframes dh-matrix-on {
  0%,
  55%,
  100% {
    opacity: 0.16;
    transform: scale(0.72);
  }
  22% {
    opacity: 1;
    transform: scale(1.08);
  }
}
/* Think: rings spreading out from the middle. */
.dh-matrix[data-kind="think"] i {
  --dh-matrix-wait: calc(hypot(var(--x) - 2, var(--y) - 2) * 0.16s);
}
/* Spiral: one light winding its way in, with a tail. */
.dh-matrix[data-kind="spiral"] i {
  --dh-matrix-wait: calc(var(--s) * 0.064s);
}
/* Scan: a column of light passing left to right. */
.dh-matrix[data-kind="scan"] i {
  --dh-matrix-wait: calc(var(--x) * 0.13s);
}
/* Wave: a diagonal sweep from one corner to the other. */
.dh-matrix[data-kind="wave"] i {
  --dh-matrix-wait: calc((var(--x) + var(--y)) * 0.1s);
}
/* Write: dot after dot, row after row, like text arriving. */
.dh-matrix[data-kind="write"] i {
  --dh-matrix-wait: calc((var(--y) * 5 + var(--x)) * 0.064s);
}
/* Spark: dots twinkling in no obvious order. */
.dh-matrix[data-kind="spark"] {
  --dh-matrix-time: 1.3s;
}
.dh-matrix[data-kind="spark"] i {
  --dh-matrix-wait: calc(mod(var(--x) * 7 + var(--y) * 13 + var(--s) * 3, 11) * 0.118s);
}
/* With motion turned down, the whole grid only breathes. */
@media (prefers-reduced-motion: reduce) {
  .dh-matrix i {
    opacity: 0.5;
    transform: none;
    animation: none;
  }
  .dh-matrix {
    animation: dh-matrix-breathe 2s ease-in-out infinite alternate;
  }
}
@keyframes dh-matrix-breathe {
  to {
    opacity: 0.5;
  }
}

/* The preview's layout. */
.dh-matrix-set {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.6em 1.8em;
  max-width: 11.5em;
  font-size: 1.4em;
}
```

## 7. SVGs and icons (verbatim)
None.

## 8. Assets
None.

## 9. Light and dark variables
- `[data-stage-theme="dark"]`: `--stage-bg: #0b0c10; --c-surface: #ffffff; --c-ink: #0b0c10;`
- `[data-stage-theme="light"]`: `--stage-bg: #f4f3ee; --c-surface: #101114; --c-ink: #ffffff;`

## 10. Responsive rules
Scales cleanly across desktop (1280px), tablet (820px), and mobile (390px).

## 11. Accessibility and reduced motion
- Preserve semantic landmarks, `aria-*` attributes, and visible `:focus-visible` outlines.
- Honor `@media (prefers-reduced-motion: reduce)` by disabling continuous motion.

## 12. Acceptance checklist
- Create each file below with the name shown, beside the project's other components and styles, and fix the import paths to match.
- Add no libraries. The code is complete as given.
- Keep the class names and the CSS as they are. Colours come from CSS variables that each have a fallback (--dh-accent, --dh-on-accent, --dh-fg, --dh-bg, --dh-muted, --dh-faint, --dh-well, --dh-raised, --dh-edge). To match this project, set those variables on a parent element to the project's own colours instead of editing the CSS.
- Sizes are in em, so it scales with the font-size of whatever contains it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
