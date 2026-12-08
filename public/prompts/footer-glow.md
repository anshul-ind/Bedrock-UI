# Footer with glow

## 1. Goal and visual summary
A dark, rounded closing panel lit from below in your colour: a last pitch with an email field, the brand and three short columns of links. Category: Blocks (full-width block).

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
<footer class="dh-footer">
  <div class="dh-footer-panel">
    <div class="dh-footer-pitch">
      <h2>Start your next project on time.</h2>
      <form action="#">
        <input type="email" name="email" placeholder="Email address" aria-label="Email address" required />
        <button type="submit">Get started</button>
      </form>
    </div>
    <div class="dh-footer-grid">
      <div class="dh-footer-brand">
        <a href="#" aria-label="Sutrix"><svg role="img" aria-label="Sutrix" viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg></a>
        <p>Planning for teams that build things meant to last.</p>
      </div>
      <div>
        <h3>Product</h3>
        <a href="#">Overview</a>
        <a href="#">Timeline</a>
        <a href="#">Reports</a>
        <a href="#">Changelog</a>
      </div>
      <div>
        <h3>Company</h3>
        <a href="#">About</a>
        <a href="#">Customers</a>
        <a href="#">Careers</a>
        <a href="#">Contact</a>
      </div>
      <div>
        <h3>Legal</h3>
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Security</a>
      </div>
    </div>
    <div class="dh-footer-base">
      <small>© 2026 Sutrix Inc.</small>
      <nav aria-label="Social">
        <a href="#">X</a>
        <a href="#">GitHub</a>
        <a href="#">LinkedIn</a>
      </nav>
    </div>
  </div>
</footer>
```

## 6. Styles and motion
Heavy stylesheet/shader (153 lines). Implement the layout, palette, and motion algorithm matching the preview.

## 7. SVGs and icons (verbatim)
```html
<svg role="img" aria-label="Sutrix" viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg>
```

```html
<svg aria-hidden viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg>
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
