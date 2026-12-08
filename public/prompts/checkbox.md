# Checkbox

## 1. Goal and visual summary
A checkbox with its label, drawn in CSS and built on a real input. Category: Forms (compact component).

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
<label class="dh-check">
  <input type="checkbox" checked />
  <span aria-hidden="true"></span>
  Remember me
</label>
```

## 6. Styles and motion
```css
.dh-check {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  color: var(--dh-fg, #171717);
  font-size: 1em;
  cursor: pointer;
}
.dh-check input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.dh-check span {
  display: grid;
  place-items: center;
  width: 1.3em;
  height: 1.3em;
  border-radius: 0.36em;
  background: var(--dh-well, #ededeb);
  box-shadow: inset 0 0 0 1px var(--dh-edge, #d6d6d2);
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-check span::after {
  content: "";
  width: 0.6em;
  height: 0.32em;
  border-left: 0.13em solid var(--dh-on-accent, var(--dh-bg, #fff));
  border-bottom: 0.13em solid var(--dh-on-accent, var(--dh-bg, #fff));
  opacity: 0;
  transform: translateY(-0.06em) rotate(-45deg);
  transition: opacity 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-check input:checked + span {
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: none;
}
.dh-check input:checked + span::after {
  opacity: 1;
}
.dh-check input:focus-visible + span {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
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
