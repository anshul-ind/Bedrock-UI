# Status dot

## 1. Goal and visual summary
A small dot with a label for the state of something: live, waiting, down or off. The live one pulses. Category: Status (compact component).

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
<div class="dh-status-row">
  <span class="dh-status" data-state="live">Operational</span>
  <span class="dh-status" data-state="wait">Deploying</span>
  <span class="dh-status" data-state="down">Down</span>
  <span class="dh-status" data-state="off">Paused</span>
</div>
```

## 6. Styles and motion
```css
.dh-status-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5em;
}
.dh-status {
  --dot: #8a8a8a;
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  color: var(--dh-fg, #171717);
  font-size: 0.875em;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.dh-status::before {
  content: "";
  width: 0.4em;
  height: 0.4em;
  border-radius: 50%;
  background: var(--dot);
}
.dh-status[data-state="live"] {
  --dot: #1fa750;
}
.dh-status[data-state="wait"] {
  --dot: #e39b0b;
}
.dh-status[data-state="down"] {
  --dot: #d92d20;
}
.dh-status[data-state="off"] {
  color: var(--dh-muted, #5c5c5c);
}
.dh-status[data-state="live"]::before {
  animation: dh-status-pulse 2s cubic-bezier(0.23, 1, 0.32, 1) infinite;
}
@keyframes dh-status-pulse {
  from {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--dot) 45%, transparent);
  }
  to {
    box-shadow: 0 0 0 0.4em color-mix(in srgb, var(--dot) 0%, transparent);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-status[data-state="live"]::before {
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
