# Segmented control

## 1. Goal and visual summary
Two or more choices in one track. The raised pill slides to the one you pick. Category: Controls (compact component).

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
<div class="dh-seg" role="radiogroup" aria-label="Billing">
  <button type="button" role="radio" aria-checked="true">Monthly</button>
  <button type="button" role="radio" aria-checked="false">Yearly</button>
</div>
```

## 6. Styles and motion
```css
.dh-seg {
  position: relative;
  display: inline-flex;
  padding: 0.22em;
  border-radius: 0.75em;
  background: var(--dh-well, #ededeb);
  font-size: 1em;
}
.dh-seg button {
  position: relative;
  z-index: 1;
  height: 2em;
  padding: 0 0.9em;
  border: 0;
  border-radius: 0.52em;
  background: transparent;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-seg button[aria-checked="true"] {
  color: var(--dh-fg, #171717);
}
.dh-seg::before,
.dh-seg:not([data-ready]) button[aria-checked="true"] {
  background: var(--dh-raised, #fff);
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.12);
}
.dh-seg[data-ready]::before {
  content: "";
  position: absolute;
  top: 0.22em;
  bottom: 0.22em;
  left: 0;
  width: var(--dh-seg-width);
  border-radius: 0.52em;
  transform: translateX(var(--dh-seg-left));
  transition:
    transform 380ms cubic-bezier(0.3, 1.25, 0.4, 1),
    width 380ms cubic-bezier(0.3, 1.25, 0.4, 1);
}
.dh-seg[data-still]::before {
  transition: none;
}
.dh-seg button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}
@media (prefers-reduced-motion: reduce) {
  .dh-seg::before { transition: none; }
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
- The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
