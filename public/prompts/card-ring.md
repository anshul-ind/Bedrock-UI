# Card ring

## 1. Goal and visual summary
Cards set on a turning ring. The one in front faces you; its neighbours have gone round the back, mirrored, with their colour wrapping away toward the edges. Category: Blocks (full-width block).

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
<section class="dh-ring-frame">
  <div class="dh-ring" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Settings">
    <article class="dh-ring-card" data-tone="ocean" data-at="front" style="--dh-ring-value:25%">
      <div class="dh-ring-face">
        <h3>Voice warmth<br />for every reply</h3>
        <div class="dh-ring-figure">
          <strong>25<sup>%</sup></strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>Formal</span><span>Friendly</span></p>
        </div>
        <footer>Tone settings</footer>
      </div>
    </article>
    <article class="dh-ring-card" data-tone="violet" data-at="right" style="--dh-ring-value:40%">
      <div class="dh-ring-face">
        <h3>Drafts kept<br />for each post</h3>
        <div class="dh-ring-figure">
          <strong>12</strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>None</span><span>All</span></p>
        </div>
        <footer>Version history</footer>
      </div>
    </article>
    <article class="dh-ring-card" data-tone="moss" data-at="far-right" style="--dh-ring-value:80%">
      <div class="dh-ring-face">
        <h3>Seats in use<br />on this plan</h3>
        <div class="dh-ring-figure">
          <strong>8</strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>0</span><span>10</span></p>
        </div>
        <footer>Team and billing</footer>
      </div>
    </article>
    <article class="dh-ring-card" data-tone="amber" data-at="far-left" style="--dh-ring-value:64%">
      <div class="dh-ring-face">
        <h3>Storage used<br />this month</h3>
        <div class="dh-ring-figure">
          <strong>64<sup>%</sup></strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>Empty</span><span>Full</span></p>
        </div>
        <footer>Files and media</footer>
      </div>
    </article>
    <article class="dh-ring-card" data-tone="rose" data-at="left" style="--dh-ring-value:72%">
      <div class="dh-ring-face">
        <h3>Render hours<br />left this week</h3>
        <div class="dh-ring-figure">
          <strong>72</strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>0</span><span>100</span></p>
        </div>
        <footer>Render engine 2.0</footer>
      </div>
    </article>
  </div>
  <div class="dh-ring-steps">
    <button type="button" aria-label="Previous card" data-ring-step="-1"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
    <button type="button" aria-label="Next card" data-ring-step="1"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 3.5 11 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
  </div>
</section>
```

## 6. Styles and motion
Heavy stylesheet/shader (252 lines). Implement the layout, palette, and motion algorithm matching the preview.

Keyframes (verbatim):
```css
@keyframes dh-ring-bend {
  from { opacity: 0; }
}
```

## 7. SVGs and icons (verbatim)
```html
<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
```

```html
<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 3.5 11 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
```

```html
<svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
```

```html
<svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6.5 3.5 11 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
```

## 8. Assets
- `/blocks/ring-pearl.jpg`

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
- The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.
- It uses an image that is not part of the code. Download it into this project and update the path: https://sutrix.dev/blocks/ring-pearl.jpg
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
