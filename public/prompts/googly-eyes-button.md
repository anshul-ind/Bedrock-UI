# Googly eyes button

## 1. Goal and visual summary
Black pill with two white eye circles and pupils that track the cursor and blink on click. Category: Actions (compact component).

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
<button class="sx-eyes-btn" type="button"><span>Get in touch</span><span class="sx-eyes" aria-hidden="true"><i class="sx-eye"><i class="sx-pupil"></i></i><i class="sx-eye"><i class="sx-pupil"></i></i></span></button>
```

## 6. Styles and motion
```css
.sx-eyes-btn{display:inline-flex;align-items:center;gap:36px;height:54px;padding:0 10px 0 26px;border:0;border-radius:999px;background:#000;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 28px -10px rgba(0,0,0,.45);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.sx-eyes-btn:hover{transform:translateY(-2px)}.sx-eyes-btn:active{transform:scale(.97)}
.sx-eyes-btn:focus-visible{outline:2px solid #6b5bd6;outline-offset:3px}
.sx-eyes{display:flex;gap:4px}
.sx-eye{width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;transition:transform .12s ease-out}
.sx-pupil{width:14px;height:14px;border-radius:50%;background:#000;transition:transform .08s linear}
.sx-eyes-btn.blink .sx-eye{transform:scaleY(.08)}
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
