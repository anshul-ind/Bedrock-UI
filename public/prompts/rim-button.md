# Rim button

## 1. Goal and visual summary
A glossy button with a thin brushed-metal rim, in a colour and in white. The arrow nudges forward on hover. Category: Actions (compact component).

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
<div class="dh-rim-row">
  <button class="dh-rim-button" type="button">Start free trial<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <button class="dh-rim-button dh-rim-button--white" type="button">Book a demo</button>
</div>
```

## 6. Styles and motion
```css
.dh-rim-button {
  --dh-rim-button-colour: var(--dh-accent, #2f66e0);
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  height: 2.9em;
  padding: 0 1.15em;
  /* The rim: a strip of brushed metal showing round a fill that stops short of the edge. */
  border: 1.5px solid transparent;
  border-radius: 0.8em;
  background:
    linear-gradient(in oklab, color-mix(in oklab, var(--dh-rim-button-colour), #fff 18%), color-mix(in oklab, var(--dh-rim-button-colour), #000 24%)) padding-box,
    linear-gradient(in oklab 160deg, #fff 0%, #b7b9c1 26%, #f7f7f9 48%, #9a9ca5 72%, #e3e4e8 100%) border-box;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.35),
    inset 0 -1px 0 rgb(0 0 0 / 0.18),
    0 1px 2px rgb(0 0 0 / 0.12),
    0 0.7em 1.5em -0.7em color-mix(in srgb, var(--dh-rim-button-colour) 70%, #000);
  color: var(--dh-on-accent, #fff);
  font-family: inherit;
  font-size: 0.875em;
  font-weight: 550;
  line-height: 1;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1), filter 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rim-button svg {
  width: 1em;
  height: 1em;
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rim-button--white {
  background:
    linear-gradient(#fff, #f6f6f7) padding-box,
    linear-gradient(in oklab 160deg, #fff 0%, #b7b9c1 26%, #f7f7f9 48%, #9a9ca5 72%, #e3e4e8 100%) border-box;
  box-shadow:
    inset 0 1px 0 #fff,
    inset 0 -1px 0 rgb(0 0 0 / 0.04),
    0 1px 2px rgb(0 0 0 / 0.12),
    0 0.7em 1.5em -0.7em rgb(4 12 48 / 0.5);
  color: #151515;
  font-weight: 500;
}
.dh-rim-button:active {
  transform: scale(0.97);
}
.dh-rim-button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 3px;
}
@media (hover: hover) {
  .dh-rim-button:hover {
    filter: brightness(1.07);
  }
  .dh-rim-button--white:hover {
    filter: brightness(0.98);
  }
  .dh-rim-button:hover svg {
    transform: translateX(2px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-rim-button,
  .dh-rim-button svg {
    transition: none;
  }
}

/* The preview's layout. */
.dh-rim-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.7em;
}
```

## 7. SVGs and icons (verbatim)
```html
<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
```

```html
<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
```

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
