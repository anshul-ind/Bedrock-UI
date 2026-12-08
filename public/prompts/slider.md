# Slider

## 1. Goal and visual summary
A range input with a filled track and a round thumb. Category: Controls (compact component).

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
<input class="dh-slider" type="range" min="0" max="100" value="62" aria-label="Volume" />
```

## 6. Styles and motion
```css
.dh-slider {
  --dh-value: 62%;
  -webkit-appearance: none;
  appearance: none;
  width: 13em;
  height: 1.4em;
  margin: 0;
  background: transparent;
  font-size: 1em;
  cursor: pointer;
}
.dh-slider::-webkit-slider-runnable-track {
  height: 0.3em;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--dh-accent, var(--dh-fg, #171717)) var(--dh-value),
    var(--dh-edge, #d6d6d2) var(--dh-value)
  );
}
.dh-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 1.4em;
  height: 1.4em;
  margin-top: -0.55em;
  border: 0;
  border-radius: 50%;
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-slider::-moz-range-track {
  height: 0.3em;
  border-radius: 999px;
  background: var(--dh-edge, #d6d6d2);
}
.dh-slider::-moz-range-progress {
  height: 0.3em;
  border-radius: 999px;
  background: var(--dh-accent, var(--dh-fg, #171717));
}
.dh-slider::-moz-range-thumb {
  width: 1.4em;
  height: 1.4em;
  border: 0;
  border-radius: 50%;
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-slider:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 4px;
  border-radius: 999px;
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
