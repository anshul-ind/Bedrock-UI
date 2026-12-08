# Shimmer button

## 1. Goal and visual summary
Near-black pill with a skewed light sweep crossing every 2.8s; hover doubles the speed. Category: Actions (compact component).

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
<button class="sx-shimmer" type="button"><span>Shimmer label</span></button>
```

## 6. Styles and motion
```css
.sx-shimmer{position:relative;overflow:hidden;height:54px;padding:0 40px;border:1px solid rgba(255,255,255,.12);border-radius:999px;background:#101114;color:#e9ecff;font:600 15px system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 30px -12px rgba(16,17,20,.6);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.sx-shimmer::before{content:"";position:absolute;top:0;bottom:0;width:60%;left:-70%;background:linear-gradient(100deg,transparent,rgba(190,205,255,.55),transparent);transform:skewX(-18deg);animation:sx-sweep 2.8s ease-in-out infinite}
@keyframes sx-sweep{0%{left:-70%}60%,100%{left:130%}}
.sx-shimmer:hover{transform:translateY(-2px)}.sx-shimmer:hover::before{animation-duration:1.4s}.sx-shimmer:active{transform:scale(.97)}
.sx-shimmer span{position:relative}
.sx-shimmer:focus-visible{outline:2px solid #8aa0ff;outline-offset:4px}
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
