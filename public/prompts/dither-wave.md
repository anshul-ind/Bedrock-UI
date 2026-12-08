# Dithered wave

## 1. Goal and visual summary
A solid field that breaks into a dot grid and dissolves downward, with a slow tide. Category: Backgrounds (full-width block).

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
<section class="dh-wave">
  <svg class="dh-wave-art" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="dhw-sea" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
        <stop class="dh-wave-deep" offset="0" />
        <stop class="dh-wave-mid" offset=".55" />
        <stop class="dh-wave-pale" offset="1" />
      </linearGradient>
      <pattern id="dhw-dots" width="5" height="5" patternUnits="userSpaceOnUse">
        <rect width="3.6" height="3.6" fill="#fff" />
      </pattern>
      <filter id="dhw-dither" x="-10%" y="-20%" width="120%" height="160%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
        <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35" result="grain" />
        <feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
        <feComponentTransfer in="sum">
          <feFuncA type="linear" slope="60" intercept="0" />
        </feComponentTransfer>
      </filter>
      <filter id="dhw-soft" x="-10%" y="-20%" width="120%" height="160%">
        <feGaussianBlur stdDeviation="22" />
      </filter>
      <mask id="dhw-grid" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520">
        <rect width="1280" height="520" fill="url(#dhw-dots)" />
      </mask>
      <mask id="dhw-sea-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style="mask-type: alpha">
        <g mask="url(#dhw-grid)">
          <path filter="url(#dhw-dither)" fill="#fff" d="M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z" />
        </g>
      </mask>
      <mask id="dhw-foam-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style="mask-type: alpha">
        <g mask="url(#dhw-grid)">
          <path filter="url(#dhw-dither)" fill="#fff" d="M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z" />
        </g>
      </mask>
    </defs>
    <rect class="dh-wave-top" width="1280" height="200" />
    <g transform="translate(0 100)">
      <rect class="dh-wave-foam dh-wave-tide dh-wave-tide--slow" width="1280" height="520" mask="url(#dhw-foam-mask)" />
      <rect class="dh-wave-tide" width="1280" height="520" fill="url(#dhw-sea)" mask="url(#dhw-sea-mask)" />
      <path class="dh-wave-tide" filter="url(#dhw-soft)" fill="url(#dhw-sea)" d="M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z" />
    </g>
  </svg>
  <div class="dh-wave-content">
    <h1>Your headline.</h1>
    <p>Put a nav, a headline and your buttons on top. The wave sits behind them.</p>
  </div>
</section>
```

## 6. Styles and motion
Heavy stylesheet/shader (66 lines). Implement the layout, palette, and motion algorithm matching the preview.

Keyframes (verbatim):
```css
@keyframes dh-wave-tide {
  from { transform: translate3d(0, -6px, 0); }
  to { transform: translate3d(0, 22px, 0); }
}
```

## 7. SVGs and icons (verbatim)
```html
<svg class="dh-wave-art" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="dhw-sea" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
        <stop class="dh-wave-deep" offset="0" />
        <stop class="dh-wave-mid" offset=".55" />
        <stop class="dh-wave-pale" offset="1" />
      </linearGradient>
      <pattern id="dhw-dots" width="5" height="5" patternUnits="userSpaceOnUse">
        <rect width="3.6" height="3.6" fill="#fff" />
      </pattern>
      <filter id="dhw-dither" x="-10%" y="-20%" width="120%" height="160%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
        <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35" result="grain" />
        <feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
        <feComponentTransfer in="sum">
          <feFuncA type="linear" slope="60" intercept="0" />
        </feComponentTransfer>
      </filter>
      <filter id="dhw-soft" x="-10%" y="-20%" width="120%" height="160%">
        <feGaussianBlur stdDeviation="22" />
      </filter>
      <mask id="dhw-grid" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520">
        <rect width="1280" height="520" fill="url(#dhw-dots)" />
      </mask>
      <mask id="dhw-sea-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style="mask-type: alpha">
        <g mask="url(#dhw-grid)">
          <path filter="url(#dhw-dither)" fill="#fff" d="M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z" />
        </g>
      </mask>
      <mask id="dhw-foam-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style="mask-type: alpha">
        <g mask="url(#dhw-grid)">
          <path filter="url(#dhw-dither)" fill="#fff" d="M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z" />
        </g>
      </mask>
    </defs>
    <rect class="dh-wave-top" width="1280" height="200" />
    <g transform="translate(0 100)">
      <rect class="dh-wave-foam dh-wave-tide dh-wave-tide--slow" width="1280" height="520" mask="url(#dhw-foam-mask)" />
      <rect class="dh-wave-tide" width="1280" height="520" fill="url(#dhw-sea)" mask="url(#dhw-sea-mask)" />
      <path class="dh-wave-tide" filter="url(#dhw-soft)" fill="url(#dhw-sea)" d="M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z" />
    </g>
  </svg>
```

```html
<svg className="dh-wave-art" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dhw-sea" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
            <stop className="dh-wave-deep" offset="0" />
            <stop className="dh-wave-mid" offset=".55" />
            <stop className="dh-wave-pale" offset="1" />
          </linearGradient>
          <pattern id="dhw-dots" width="5" height="5" patternUnits="userSpaceOnUse">
            <rect width="3.6" height="3.6" fill="#fff" />
          </pattern>
          <filter id="dhw-dither" x="-10%" y="-20%" width="120%" height="160%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
            <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35" result="grain" />
            <feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
            <feComponentTransfer in="sum">
              <feFuncA type="linear" slope="60" intercept="0" />
            </feComponentTransfer>
          </filter>
          <filter id="dhw-soft" x="-10%" y="-20%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <mask id="dhw-grid" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520">
            <rect width="1280" height="520" fill="url(#dhw-dots)" />
          </mask>
          <mask id="dhw-sea-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style={{ maskType: "alpha" }}>
            <g mask="url(#dhw-grid)">
              <path filter="url(#dhw-dither)" fill="#fff" d={WAVE} />
            </g>
          </mask>
          <mask id="dhw-foam-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style={{ maskType: "alpha" }}>
            <g mask="url(#dhw-grid)">
              <path filter="url(#dhw-dither)" fill="#fff" d={FOAM} />
            </g>
          </mask>
        </defs>
        <rect className="dh-wave-top" width="1280" height="200" />
        <g transform="translate(0 100)">
          <rect className="dh-wave-foam dh-wave-tide dh-wave-tide--slow" width="1280" height="520" mask="url(#dhw-foam-mask)" />
          <rect className="dh-wave-tide" width="1280" height="520" fill="url(#dhw-sea)" mask="url(#dhw-sea-mask)" />
          <path className="dh-wave-tide" filter="url(#dhw-soft)" fill="url(#dhw-sea)" d={SOLID} />
        </g>
      </svg>
```

## 8. Assets
None.

## 9. Light and dark variables
- `[data-stage-theme="dark"]`: `--stage-bg: #0b0c10; --c-surface: #ffffff; --c-ink: #0b0c10;`
- `[data-stage-theme="light"]`: `--stage-bg: #f4f3ee; --c-surface: #101114; --c-ink: #ffffff;`

## 10. Responsive rules
Container-query / fluid layout targeting 1200px desktop down to 390px mobile.

## 11. Accessibility and reduced motion
- Preserve semantic landmarks, `aria-*` attributes, and visible `:focus-visible` outlines.
- Honor `@media (prefers-reduced-motion: reduce)` by disabling continuous motion.

## 12. Acceptance checklist
- Create each file below with the name shown, beside the project's other components and styles, and fix the import paths to match.
- Add no libraries. The code is complete as given.
- Keep the class names and the CSS as they are. Colours come from CSS variables that each have a fallback (--dh-accent, --dh-on-accent, --dh-fg, --dh-bg, --dh-muted, --dh-faint, --dh-well, --dh-raised, --dh-edge). To match this project, set those variables on a parent element to the project's own colours instead of editing the CSS.
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
