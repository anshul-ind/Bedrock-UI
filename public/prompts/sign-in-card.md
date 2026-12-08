# Sign-in card

## 1. Goal and visual summary
A small sign-in card: a strip of your colour that breaks into dots, one email field and one button. Category: Forms (full-width block).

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
<section class="dh-signcard">
  <form class="dh-signcard-card">
    <div class="dh-signcard-top"><svg viewBox="0 0 52 40" fill="currentColor" aria-hidden="true"><path d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z" /></svg></div>
    <div class="dh-signcard-body">
      <h2>Sign in</h2>
      <p>Enter your email and we will send you a sign-in link.</p>
      <label>
        <span>Email</span>
        <input type="email" name="email" placeholder="name@studio.co" autocomplete="email" required />
      </label>
      <button type="submit">Email me a sign-in link</button>
      <p class="dh-signcard-note" role="status" hidden></p>
    </div>
  </form>
</section>
```

## 6. Styles and motion
```css
.dh-signcard {
  display: grid;
  grid-template-columns: minmax(0, 340px);
  justify-content: center;
  padding: 56px 20px;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dh-signcard-card {
  --accent: var(--dh-accent, #2563ff);
  overflow: hidden;
  border-radius: 12px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}
.dh-signcard-top {
  height: 84px;
  padding: 18px 20px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  color: var(--dh-on-accent, #fff);
  -webkit-mask-image: linear-gradient(#000 46%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  mask-image: linear-gradient(#000 46%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  -webkit-mask-size: auto, 5px 5px;
  mask-size: auto, 5px 5px;
}
.dh-signcard-top svg {
  display: block;
  height: 20px;
}
.dh-signcard-body {
  display: grid;
  padding: 0 20px 20px;
}
.dh-signcard h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: -0.02em;
}
.dh-signcard p {
  margin: 2px 0 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-signcard label {
  display: grid;
  gap: 5px;
  margin: 18px 0 12px;
}
.dh-signcard label span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}
.dh-signcard input {
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signcard input::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
.dh-signcard input:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-signcard button {
  height: 32px;
  border: 0;
  border-radius: 7px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signcard button:active {
  transform: scale(0.98);
}
.dh-signcard button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
.dh-signcard .dh-signcard-note {
  margin-top: 10px;
  text-align: center;
}
.dh-signcard-note[hidden] {
  display: none;
}
@media (pointer: coarse) {
  .dh-signcard input,
  .dh-signcard button {
    height: 44px;
  }
  .dh-signcard input {
    font-size: 16px;
  }
}
```

## 7. SVGs and icons (verbatim)
```html
<svg viewBox="0 0 52 40" fill="currentColor" aria-hidden="true"><path d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z" /></svg>
```

```html
<svg viewBox="0 0 52 40" fill="currentColor" aria-hidden><path d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z" /></svg>
```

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
