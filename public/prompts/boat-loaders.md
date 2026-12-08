# Boat loaders

## 1. Goal and visual summary
Four more ways to wait with the boat: rocking on a sliding sea, being built piece by piece, a fleet of three taking turns, and a crossing that fills a line. CSS only. Category: Status (compact component).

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
<div class="dh-sail-set">
  <div class="dh-sail dh-sail--swell" role="status" aria-label="Loading">
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <span class="dh-sail-sea" aria-hidden="true"></span>
  </div>
  <div class="dh-sail dh-sail--build" role="status" aria-label="Loading">
    <span class="dh-sail-kit" aria-hidden="true">
      <i class="dh-sail-hull"></i>
      <i class="dh-sail-mast"></i>
      <i class="dh-sail-jib"></i>
      <i class="dh-sail-main"></i>
    </span>
  </div>
  <div class="dh-sail dh-sail--fleet" role="status" aria-label="Loading">
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <i class="dh-sail-boat" aria-hidden="true"></i>
  </div>
  <div class="dh-sail dh-sail--voyage" role="status" aria-label="Loading">
    <span class="dh-sail-route" aria-hidden="true"><i class="dh-sail-boat"></i></span>
  </div>
</div>
```

## 6. Styles and motion
Heavy stylesheet/shader (496 lines). Implement the layout, palette, and motion algorithm matching the preview.

Keyframes (verbatim):
```css
@keyframes dh-sail-rock {
  from {
    transform: translateY(calc(var(--u) * 0.5)) rotate(-5deg);
  }
  to {
    transform: translateY(calc(var(--u) * -0.5)) rotate(5deg);
  }
}

@keyframes dh-sail-slide {
  to {
    transform: translateX(calc(var(--u) * -4));
  }
}

@keyframes dh-sail-hull {
  0% {
    opacity: 0;
    transform: translateY(calc(var(--u) * 3));
  }
  14%,
  100% {
    opacity: 1;
    transform: none;
  }
}

@keyframes dh-sail-mast {
  0%,
  12% {
    transform: scaleY(0);
  }
  30%,
  100% {
    transform: none;
  }
}

@keyframes dh-sail-jib {
  0%,
  28% {
    transform: scaleX(0);
  }
  46%,
  100% {
    transform: none;
  }
}

@keyframes dh-sail-main {
  0%,
  40% {
    transform: scaleX(0);
  }
  60%,
  100% {
    transform: none;
  }
}

@keyframes dh-sail-leave {
  0%,
  78% {
    opacity: 1;
    transform: none;
  }
  100% {
    opacity: 0;
    transform: translateX(calc(var(--u) * 10));
  }
}

@keyframes dh-sail-hop {
  0%,
  60%,
  100% {
    opacity: 0.4;
    transform: none;
  }
  30% {
    opacity: 1;
    transform: translateY(calc(var(--u) * -5)) rotate(-8deg);
  }
}

@keyframes dh-sail-cross {
  0% {
    transform: translateX(calc(var(--u) * -17)) rotate(-3deg);
  }
  25% {
    transform: translateX(calc(var(--u) * 3)) rotate(3deg);
  }
  50% {
    transform: translateX(calc(var(--u) * 24)) rotate(-3deg);
  }
  75% {
    transform: translateX(calc(var(--u) * 44)) rotate(3deg);
  }
  100% {
    transform: translateX(calc(var(--u) * 65)) rotate(-3deg);
  }
}

@keyframes dh-sail-fill {
  0% {
    transform: scaleX(0);
  }
  88% {
    opacity: 1;
    transform: scaleX(1);
  }
  100% {
    opacity: 0;
    transform: scaleX(1);
  }
}

@keyframes dh-sail-breathe {
  to {
    opacity: 0.5;
  }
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
