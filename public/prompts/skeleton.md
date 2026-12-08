# Skeleton

## 1. Goal and visual summary
Grey placeholder shapes that shimmer where content is about to appear. Category: Status (compact component).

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
<div class="dh-skeleton" role="status" aria-label="Loading">
  <i class="dh-skeleton-circle"></i>
  <div>
    <i style="width: 45%"></i>
    <i style="width: 90%"></i>
    <i style="width: 70%"></i>
  </div>
</div>
```

## 6. Styles and motion
```css
.dh-skeleton {
  display: flex;
  gap: 0.9em;
  width: 18em;
  max-width: 100%;
}
.dh-skeleton > div {
  display: grid;
  flex: 1;
  gap: 0.65em;
  padding-top: 0.3em;
}
.dh-skeleton i {
  display: block;
  height: 0.55em;
  border-radius: 0.3em;
  background: linear-gradient(
      100deg,
      transparent 30%,
      color-mix(in srgb, var(--dh-raised, #fff) 55%, transparent) 50%,
      transparent 70%
    )
    0 0 / 250% 100% var(--dh-well, #ededeb);
  animation: dh-skeleton-shimmer 1.6s ease-in-out infinite;
}
.dh-skeleton .dh-skeleton-circle {
  flex: none;
  width: 2.25em;
  height: 2.25em;
  border-radius: 50%;
}
@keyframes dh-skeleton-shimmer {
  from {
    background-position: 120% 0;
  }
  to {
    background-position: -120% 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-skeleton i {
    animation: none;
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
