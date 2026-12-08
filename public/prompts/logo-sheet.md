# Logo sheet

## 1. Goal and visual summary
A dark presentation sheet for an app icon: a glowing tile on a dotted grid with construction lines and measurements. Drop your own logo into the middle. Category: Blocks (full-width block).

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
<section class="dh-logosheet">
  <p class="dh-logosheet-title">Logo design</p>
  <div class="dh-logosheet-stage">
    <i class="dh-logosheet-guides" aria-hidden="true"></i>
    <span class="dh-logosheet-rule" data-rule="unit">1X</span>
    <span class="dh-logosheet-rule" data-rule="height">h = 256px</span>
    <span class="dh-logosheet-rule" data-rule="width">w = 256px</span>
    <span class="dh-logosheet-rule" data-rule="side">1X</span>
    <label class="dh-logosheet-tile">
      <input type="file" accept="image/*" />
      <span class="dh-logosheet-mark" style="font:700 64px/1 sans-serif">S</span>
      <span>Drop a logo, or click to choose one</span>
    </label>
  </div>
  <div class="dh-logosheet-tools">
    <button type="button" data-logosheet-pick>Upload logo</button>
    <button type="button" data-logosheet-white aria-pressed="false">Make it white</button>
  </div>
  <footer>
    <span>Designed by Northfield</span>
    <span>Halden Tech. All rights reserved</span>
  </footer>
</section>
```

## 6. Styles and motion
Heavy stylesheet/shader (245 lines). Implement the layout, palette, and motion algorithm matching the preview.

## 7. SVGs and icons (verbatim)
None.

## 8. Assets
- `/blocks/logosheet-mark.svg`

## 9. Light and dark variables
- `[data-stage-theme="dark"]`: `--stage-bg: #0b0c10; --c-surface: #ffffff; --c-ink: #0b0c10;`
- `[data-stage-theme="light"]`: `--stage-bg: #f4f3ee; --c-surface: #101114; --c-ink: #ffffff;`

## 10. Responsive rules
Container-query / fluid layout targeting 720px desktop down to 390px mobile.

## 11. Accessibility and reduced motion
- Preserve semantic landmarks, `aria-*` attributes, and visible `:focus-visible` outlines.
- Honor `@media (prefers-reduced-motion: reduce)` by disabling continuous motion.

## 12. Acceptance checklist
- Create each file below with the name shown, beside the project's other components and styles, and fix the import paths to match.
- Add no libraries. The code is complete as given.
- Keep the class names and the CSS as they are. Colours come from CSS variables that each have a fallback (--dh-accent, --dh-on-accent, --dh-fg, --dh-bg, --dh-muted, --dh-faint, --dh-well, --dh-raised, --dh-edge). To match this project, set those variables on a parent element to the project's own colours instead of editing the CSS.
- The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.
- It uses an image that is not part of the code. Download it into this project and update the path: https://sutrix.dev/blocks/logosheet-mark.svg
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
