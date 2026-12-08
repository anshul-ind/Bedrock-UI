# Spinner

## 1. Goal and visual summary
A ring that turns while something loads, on its own or inside a button. Category: Status (compact component).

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
<div class="dh-spinner-row">
  <span class="dh-spinner" role="status" aria-label="Loading"></span>
  <button class="dh-spinner-button" type="button" disabled>
    <span class="dh-spinner"></span>
    Saving…
  </button>
</div>
```

## 6. Styles and motion
```css
.dh-spinner-row {
  display: flex;
  align-items: center;
  gap: 1.5em;
}
.dh-spinner {
  display: inline-block;
  width: 1em;
  height: 1em;
  border: 0.11em solid color-mix(in srgb, currentColor 18%, transparent);
  border-top-color: currentColor;
  border-radius: 50%;
  color: var(--dh-accent, var(--dh-fg, #171717));
  animation: dh-spinner-turn 700ms linear infinite;
}
@keyframes dh-spinner-turn {
  to {
    rotate: 360deg;
  }
}
.dh-spinner-button {
  display: inline-flex;
  align-items: center;
  gap: 0.55em;
  height: 2.6em;
  padding: 0 1.15em;
  border: 0;
  border-radius: 0.65em;
  background: var(--dh-accent, var(--dh-fg, #171717));
  color: var(--dh-on-accent, var(--dh-bg, #fff));
  font-family: inherit;
  font-size: 1em;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.dh-spinner-button .dh-spinner {
  width: 0.9em;
  height: 0.9em;
  color: inherit;
}
@media (prefers-reduced-motion: reduce) {
  .dh-spinner {
    animation-duration: 2.4s;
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
