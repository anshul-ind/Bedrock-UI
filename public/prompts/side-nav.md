# Side nav

## 1. Goal and visual summary
A grouped list of links for the side of a page. One coloured pill slides to the row you pick, like an iOS tab switch. Category: Controls (full-width block).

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
<section class="dh-sidenav-frame">
  <nav class="dh-sidenav" aria-label="Library">
    <p>Actions</p>
    <a href="#">Button</a>
    <a href="#">Toolbar</a>
    <a href="#">Glow button <b>Pro</b></a>
    <p>Controls</p>
    <a href="#">Toggle</a>
    <a href="#" aria-current="page">Segmented control</a>
    <a href="#">Slider</a>
  </nav>
</section>
```

## 6. Styles and motion
```css
.dh-sidenav-frame {
  display: grid;
  justify-content: center;
  padding: 40px 20px;
  background: var(--dh-bg, #fff);
}
.dh-sidenav {
  --dh-sidenav-colour: var(--dh-accent, #2563ff);
  position: relative;
  display: flex;
  flex-direction: column;
  width: 240px;
  color: var(--dh-muted, #5c5c5c);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dh-sidenav p {
  margin: 0;
  padding: 18px 12px 6px;
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
}
.dh-sidenav p:first-child {
  padding-top: 0;
}
.dh-sidenav a {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  transition: color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-sidenav a[aria-current] {
  color: var(--dh-on-accent, #fff);
}
.dh-sidenav b {
  padding: 0 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dh-sidenav-colour) 14%, transparent);
  color: color-mix(in srgb, var(--dh-sidenav-colour) 80%, var(--dh-fg, #171717));
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  transition: background-color 200ms cubic-bezier(0.23, 1, 0.32, 1), color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-sidenav a[aria-current] b {
  background: rgb(255 255 255 / 0.22);
  color: inherit;
}
/* The chosen row is drawn like a pressed-in button: a soft top-to-bottom shade,
   a darker edge, a pale line along the top and a tinted drop beneath. */
.dh-sidenav::before,
.dh-sidenav:not([data-ready]) a[aria-current] {
  background: linear-gradient(180deg, color-mix(in srgb, var(--dh-sidenav-colour) 84%, #fff), var(--dh-sidenav-colour));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--dh-sidenav-colour) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-sidenav-colour) 40%, transparent),
    0 4px 8px -3px color-mix(in srgb, var(--dh-sidenav-colour) 45%, transparent);
}
/* One pill that slides to the chosen row, with a soft overshoot. */
.dh-sidenav[data-ready]::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 32px;
  border-radius: 8px;
  transform: translateY(var(--dh-sidenav-top));
  transition: transform 420ms cubic-bezier(0.3, 1.25, 0.4, 1);
}
.dh-sidenav[data-still]::before {
  transition: none;
}
.dh-sidenav a:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}
@media (hover: hover) {
  .dh-sidenav a:not([aria-current]):hover {
    color: var(--dh-fg, #171717);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-sidenav::before { transition: none; }
}
@media (pointer: coarse) {
  .dh-sidenav a,
  .dh-sidenav[data-ready]::before { height: 44px; }
  .dh-sidenav { font-size: 15px; }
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
Container-query / fluid layout targeting 640px desktop down to 390px mobile.

## 11. Accessibility and reduced motion
- Preserve semantic landmarks, `aria-*` attributes, and visible `:focus-visible` outlines.
- Honor `@media (prefers-reduced-motion: reduce)` by disabling continuous motion.

## 12. Acceptance checklist
- Create each file below with the name shown, beside the project's other components and styles, and fix the import paths to match.
- Add no libraries. The code is complete as given.
- Keep the class names and the CSS as they are. Colours come from CSS variables that each have a fallback (--dh-accent, --dh-on-accent, --dh-fg, --dh-bg, --dh-muted, --dh-faint, --dh-well, --dh-raised, --dh-edge). To match this project, set those variables on a parent element to the project's own colours instead of editing the CSS.
- The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
