# Progress bar

## 1. Goal and visual summary
A labelled bar that fills as something completes, with the figure beside it. Category: Status (compact component).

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
<div class="dh-progress">
  <div class="dh-progress-head">
    <span>Uploading 3 files</span>
    <span>64%</span>
  </div>
  <div class="dh-progress-track" role="progressbar" aria-label="Uploading 3 files" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64">
    <i style="width: 64%"></i>
  </div>
</div>
```

## 6. Styles and motion
```css
.dh-progress {
  width: 15em;
  color: var(--dh-fg, #171717);
  font-size: 1em;
}
.dh-progress-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.6em;
  font-size: 0.85em;
  letter-spacing: -0.01em;
}
.dh-progress-head span:last-child {
  color: var(--dh-muted, #5c5c5c);
  font-variant-numeric: tabular-nums;
}
.dh-progress-track {
  height: 0.25em;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dh-well, #ededeb);
}
.dh-progress-track i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--dh-accent, var(--dh-fg, #171717));
  transition: width 320ms cubic-bezier(0.32, 0.72, 0, 1);
}
@media (prefers-reduced-motion: reduce) {
  .dh-progress-track i {
    transition: none;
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
