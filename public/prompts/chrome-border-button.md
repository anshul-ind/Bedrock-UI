# Chrome border button

## 1. Goal and visual summary
White pill with a rotating 2px conic-gradient metallic border that speeds up on hover. Category: Actions (compact component).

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
<button class="sx-chrome" type="button">Chrome label</button>
```

## 6. Styles and motion
```css
@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
.sx-chrome{--a:0deg;position:relative;height:54px;padding:0 38px;border:2px solid transparent;border-radius:999px;font:600 15px system-ui,sans-serif;color:#222;cursor:pointer;background:linear-gradient(#fffefb,#fffefb) padding-box,conic-gradient(from var(--a),#2b2b2b,#d9d9d9,#fff,#8e8e8e,#e04a6f,#f5b04a,#7aa7ff,#2b2b2b) border-box;animation:sx-spin 5s linear infinite;box-shadow:0 14px 28px -12px rgba(0,0,0,.35);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
@keyframes sx-spin{to{--a:360deg}}
.sx-chrome:hover{animation-duration:1.8s;transform:translateY(-2px)}.sx-chrome:active{transform:scale(.97)}
.sx-chrome:focus-visible{outline:2px solid #6b5bd6;outline-offset:4px}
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
- Keep the class names and the CSS as they are, so the design looks as it does in the Sutrix UI library.
- Sizes are in em, so it scales with the font-size of whatever contains it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
