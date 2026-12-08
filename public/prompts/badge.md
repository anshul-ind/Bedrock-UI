# Badge

## 1. Goal and visual summary
A small round label for a status, in neutral, green and blue. Category: Status (compact component).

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
<span class="dh-badge dh-badge--green">Live</span>
<span class="dh-badge">Draft</span>
<span class="dh-badge dh-badge--blue">Beta</span>
```

## 6. Styles and motion
```css
.dh-badge {
  display: inline-flex;
  align-items: center;
  height: 1.7em;
  padding: 0 0.65em;
  border-radius: 999px;
  background: var(--dh-raised, #fff);
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.88em;
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 0 0 1px rgb(23 23 23 / 0.08), 0 1px 2px rgb(23 23 23 / 0.1);
}
.dh-badge--green {
  background: #e2f4e6;
  color: #1c7a3a;
  box-shadow: 0 0 0 1px rgb(28 122 58 / 0.14);
}
.dh-badge--blue {
  background: #e6edff;
  color: #1d4ed8;
  box-shadow: 0 0 0 1px rgb(29 78 216 / 0.14);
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
