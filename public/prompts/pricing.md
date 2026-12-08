# Pricing

## 1. Goal and visual summary
Three plans with patterned headers, a monthly and yearly switch that changes the prices, and one plan picked out. Category: Blocks (full-width block).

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
<section class="dh-pricing">
  <header class="dh-pricing-head">
    <div>
      <h2>Plans</h2>
      <p>Move up when your team grows.</p>
    </div>
    <div class="dh-pricing-switch" role="radiogroup" aria-label="Billing period">
      <button type="button" role="radio" aria-checked="false" data-period="monthly">Monthly</button>
      <button type="button" role="radio" aria-checked="true" data-period="yearly">Yearly <span>2 months free</span></button>
    </div>
  </header>
  <div class="dh-pricing-plans">
    <article>
      <div class="dh-pricing-art dh-pricing-art--dots" aria-hidden="true"></div>
      <div class="dh-pricing-body">
        <div class="dh-pricing-title">
          <h3>Solo</h3>
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="3"/><circle cx="12" cy="4" r="3"/><circle cx="4" cy="12" r="3"/><circle cx="12" cy="12" r="3"/></svg>
          <p class="dh-pricing-price"><b data-monthly="£4" data-yearly="£40">£40</b> <span data-monthly="a month" data-yearly="a year">a year</span></p>
        </div>
        <p>One workspace, unlimited notes and a week of history.</p>
        <a href="#">Choose Solo</a>
      </div>
    </article>
    <article>
      <div class="dh-pricing-art dh-pricing-art--rings" aria-hidden="true"></div>
      <span class="dh-pricing-flag">Popular</span>
      <div class="dh-pricing-body">
        <div class="dh-pricing-title">
          <h3>Team</h3>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 2a5 5 0 1 1 0 10A5 5 0 0 1 8 3Z"/><circle cx="8" cy="8" r="3"/></svg>
          <p class="dh-pricing-price"><b data-monthly="£8" data-yearly="£80">£80</b> <span data-monthly="a month" data-yearly="a year">a year</span></p>
        </div>
        <p>Unlimited workspaces, shared decisions and a year of history.</p>
        <a class="dh-pricing-primary" href="#">Choose Team</a>
      </div>
    </article>
    <article>
      <div class="dh-pricing-art dh-pricing-art--grid" aria-hidden="true"></div>
      <div class="dh-pricing-body">
        <div class="dh-pricing-title">
          <h3>Company</h3>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1h4v4H1zM6 1h4v4H6zM11 1h4v4h-4zM1 6h4v4H1zM6 6h4v4H6zM11 6h4v4h-4zM1 11h4v4H1zM6 11h4v4H6zM11 11h4v4h-4z"/></svg>
          <p class="dh-pricing-price"><b data-monthly="£16" data-yearly="£160">£160</b> <span data-monthly="a month" data-yearly="a year">a year</span></p>
        </div>
        <p>Single sign-on, an audit log and history that never expires.</p>
        <a href="#">Choose Company</a>
      </div>
    </article>
  </div>
  <p class="dh-pricing-foot">More than 200 people? <a href="#">Talk to us about Enterprise</a>.</p>
</section>
```

## 6. Styles and motion
Heavy stylesheet/shader (188 lines). Implement the layout, palette, and motion algorithm matching the preview.

## 7. SVGs and icons (verbatim)
```html
<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="3"/><circle cx="12" cy="4" r="3"/><circle cx="4" cy="12" r="3"/><circle cx="12" cy="12" r="3"/></svg>
```

```html
<svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 2a5 5 0 1 1 0 10A5 5 0 0 1 8 3Z"/><circle cx="8" cy="8" r="3"/></svg>
```

```html
<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1h4v4H1zM6 1h4v4H6zM11 1h4v4h-4zM1 6h4v4H1zM6 6h4v4H6zM11 6h4v4h-4zM1 11h4v4H1zM6 11h4v4H6zM11 11h4v4h-4z"/></svg>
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
- The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
