# Notice

## 1. Goal and visual summary
A quiet line of text with a coloured dot, for something worth knowing: done, be careful, or gone wrong. Category: Status (compact component).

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
<div class="dh-notice-stack">
  <p class="dh-notice" data-kind="good"><span><b>Saved.</b> Your changes are live.</span></p>
  <p class="dh-notice" data-kind="warn"><span><b>Trial ends in 3 days.</b> Add a card to keep going.</span></p>
  <p class="dh-notice" data-kind="bad"><span><b>Payment failed.</b> Check the card and try again.</span></p>
</div>
```

## 6. Styles and motion
```css
.dh-notice-stack {
  display: grid;
  gap: 0.4em;
  width: 18em;
  max-width: 100%;
}
.dh-notice {
  --hue: #8a8a8a;
  display: flex;
  gap: 0.65em;
  margin: 0;
  padding: 0.55em 0.8em;
  border-radius: 0.6em;
  background: var(--dh-well, #ededeb);
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.875em;
  line-height: 1.45;
  text-align: left;
}
.dh-notice::before {
  content: "";
  flex: none;
  width: 0.45em;
  height: 0.45em;
  margin-top: 0.5em;
  border-radius: 50%;
  background: var(--hue);
}
.dh-notice b {
  color: var(--dh-fg, #171717);
  font-weight: 500;
}
.dh-notice[data-kind="good"] {
  --hue: #1fa750;
}
.dh-notice[data-kind="warn"] {
  --hue: #e39b0b;
}
.dh-notice[data-kind="bad"] {
  --hue: #d92d20;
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
