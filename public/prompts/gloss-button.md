# Gloss button

## 1. Goal and visual summary
Lavender-to-peach pill with a glossy top highlight and cursor-tracking radial glow. Category: Actions (compact component).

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
<button class="sx-gloss" type="button"><span>Gloss label</span></button>
```

## 6. Styles and motion
```css
.sx-gloss{--mx:50%;--my:50%;position:relative;height:54px;padding:0 40px;border:0;border-radius:999px;overflow:hidden;cursor:pointer;font:600 15px system-ui,sans-serif;color:#5b4f69;background:linear-gradient(115deg,#cdbfe3 0%,#e4d1d9 55%,#f1d9bf 100%);box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 -6px 12px rgba(120,90,140,.18),0 12px 26px -10px rgba(110,80,130,.45);transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
.sx-gloss::before{content:"";position:absolute;inset:0;background:radial-gradient(120px 80px at var(--mx) var(--my),rgba(255,255,255,.75),transparent 70%);opacity:0;transition:opacity .3s}
.sx-gloss::after{content:"";position:absolute;left:8%;right:8%;top:3px;height:42%;border-radius:999px;background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,0))}
.sx-gloss:hover{transform:translateY(-2px)}.sx-gloss:hover::before{opacity:1}.sx-gloss:active{transform:scale(.97)}
.sx-gloss span{position:relative;z-index:1}
.sx-gloss:focus-visible{outline:2px solid #6b5bd6;outline-offset:3px}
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
- The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
