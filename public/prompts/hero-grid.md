# Hero with grid and glow

## 1. Goal and visual summary
A dark landing page opener on a ruled grid: nav, a split headline, a product window, a quote and customer logos over a blue glow. Category: Blocks (full-width block).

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
<section class="dh-grid">
  <div class="dh-grid-inner">
    <header class="dh-grid-nav">
      <a href="#"><img src="/blocks/grid-hero-logo.svg" alt="Sutrix" width="120" height="21" /></a>
      <nav>
        <a href="#">Product <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></a>
        <a href="#">Docs <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></a>
        <a href="#">Pricing</a>
        <a href="#">Changelog</a>
      </nav>
      <a class="dh-grid-signin" href="#">Sign in</a>
      <a class="dh-grid-button dh-grid-button--small" href="#">Start free <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></a>
    </header>
    <div class="dh-grid-hero">
      <div>
        <h1>Know your numbers. Without building another dashboard.</h1>
        <div class="dh-grid-actions">
          <a class="dh-grid-button" href="#">Build your first report <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></a>
          <a class="dh-grid-ghost" href="#">Talk to sales</a>
        </div>
      </div>
      <p>Connect your data, track what matters and share live reports with your team, from the tools you already use or straight from ours.</p>
    </div>
    <div class="dh-grid-stage">
      <div class="dh-grid-window">
        <div class="dh-grid-screen">
          <div class="dh-grid-bar">
            <span><i></i><i></i><i></i></span>
            <b>app.logoipsum.com</b>
          </div>
          <img src="/blocks/grid-hero-app.png" alt="The product: a dashboard with four figures and a chart of visitors over three months" width="2668" height="2824" />
        </div>
      </div>
    </div>
    <figure class="dh-grid-quote">
      <figcaption>fieldnote</figcaption>
      <blockquote>“We replaced four reporting tools in a weekend. The numbers, the charts and the alerts just work.”</blockquote>
      <p><img src="/blocks/grid-hero-avatar.jpg" alt="" width="32" height="32" /> Jordan Ellis, Head of Data</p>
    </figure>
    <div class="dh-grid-trust">
      <p>Trusted by teams at the world’s leading companies.</p>
      <div>
        <img src="/blocks/grid-hero-client-1.svg" alt="Sutrix" width="32" height="26" />
        <img src="/blocks/grid-hero-client-2.svg" alt="Sutrix" width="121" height="18" />
        <img src="/blocks/grid-hero-client-3.svg" alt="Sutrix" width="29" height="26" />
        <img src="/blocks/grid-hero-client-4.svg" alt="Sutrix" width="57" height="26" />
        <img src="/blocks/grid-hero-client-5.svg" alt="Sutrix" width="110" height="26" />
        <img src="/blocks/grid-hero-client-6.svg" alt="Sutrix" width="120" height="20" />
        <img src="/blocks/grid-hero-client-7.svg" alt="Sutrix" width="31" height="26" />
      </div>
    </div>
  </div>
</section>
```

## 6. Styles and motion
Heavy stylesheet/shader (372 lines). Implement the layout, palette, and motion algorithm matching the preview.

## 7. SVGs and icons (verbatim)
```html
<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
```

```html
<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
```

```html
<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
```

## 8. Assets
- `/blocks/grid-hero-logo.svg`
- `/blocks/grid-hero-app.png`
- `/blocks/grid-hero-avatar.jpg`
- `/blocks/grid-hero-client-1.svg`
- `/blocks/grid-hero-client-2.svg`
- `/blocks/grid-hero-client-3.svg`
- `/blocks/grid-hero-client-4.svg`
- `/blocks/grid-hero-client-5.svg`
- `/blocks/grid-hero-client-6.svg`
- `/blocks/grid-hero-client-7.svg`
- `/blocks/grid-hero-noise.png`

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
- Keep the class names and the CSS as they are, so the design looks as it does in the Sutrix UI library.
- It uses images that are not part of the code. Download each one into this project and update the path: https://sutrix.dev/blocks/grid-hero-logo.svg, https://sutrix.dev/blocks/grid-hero-app.png, https://sutrix.dev/blocks/grid-hero-avatar.jpg, https://sutrix.dev/blocks/grid-hero-client-1.svg, https://sutrix.dev/blocks/grid-hero-client-2.svg, https://sutrix.dev/blocks/grid-hero-client-3.svg, https://sutrix.dev/blocks/grid-hero-client-4.svg, https://sutrix.dev/blocks/grid-hero-client-5.svg, https://sutrix.dev/blocks/grid-hero-client-6.svg, https://sutrix.dev/blocks/grid-hero-client-7.svg, https://sutrix.dev/blocks/grid-hero-noise.png
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
