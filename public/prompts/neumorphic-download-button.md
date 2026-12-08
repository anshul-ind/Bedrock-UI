# Neumorphic download button

## 1. Goal and visual summary
Soft off-white pill with dual shadows and an animated 1.8s circular download progress ring. Category: Actions (compact component).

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
<button class="sx-nm" type="button"><span class="sx-nm-ico"><svg class="sx-nm-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21"/></svg><svg class="sx-nm-icon" viewBox="0 0 24 24"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/></svg></span><span class="sx-nm-text">Download</span></button>
```

## 6. Styles and motion
```css
.sx-nm{--p:0;position:relative;display:inline-flex;align-items:center;gap:16px;height:60px;padding:0 30px 0 10px;border:0;border-radius:999px;background:#efefea;color:#2a2a2a;font:500 15px system-ui,sans-serif;cursor:pointer;box-shadow:-7px -7px 16px rgba(255,255,255,.95),8px 8px 18px rgba(0,0,0,.13);transition:box-shadow .25s,transform .25s}
.sx-nm:hover{transform:translateY(-1px)}
.sx-nm:active,.sx-nm.busy{box-shadow:inset -4px -4px 10px rgba(255,255,255,.9),inset 5px 5px 12px rgba(0,0,0,.13)}
.sx-nm-ico{position:relative;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#efefea;box-shadow:inset 2px 2px 5px rgba(0,0,0,.1),inset -2px -2px 5px #fff}
.sx-nm-ico svg{width:18px;height:18px;stroke:#7a7a75;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sx-nm-ring{position:absolute;inset:-2px;width:44px;height:44px;transform:rotate(-90deg)}.sx-nm-ring circle{fill:none;stroke:#6b8f71;stroke-width:3;stroke-linecap:round;stroke-dasharray:132;stroke-dashoffset:calc(132 - 132*var(--p))}
.sx-nm.done .sx-nm-ico svg{stroke:#4f7a57}
.sx-nm:focus-visible{outline:2px solid #6b5bd6;outline-offset:4px}
```

## 7. SVGs and icons (verbatim)
```html
<svg class="sx-nm-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21"/></svg>
```

```html
<svg class="sx-nm-icon" viewBox="0 0 24 24"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/></svg>
```

```html
<svg className="sx-nm-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21" /></svg>
```

```html
<svg className="sx-nm-icon" viewBox="0 0 24 24">
          <path d={state === "done" ? "M5 12.5l4.5 4.5L19 7.5" : "M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"} />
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
- Keep the class names and the CSS as they are, so the design looks as it does in the Sutrix UI library.
- Sizes are in em, so it scales with the font-size of whatever contains it.
- The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
