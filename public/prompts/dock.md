# Dock

## 1. Goal and visual summary
A frosted glass dock of app icons, shown over a wash of blue light. Icons swell as the pointer passes, hop when opened and show their name above. Category: Controls (full-width block).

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
<section class="dh-dock-frame">
  <nav class="dh-dock" aria-label="Apps">
    <a href="#">
      <img src="/blocks/dock-claude.png" alt="Claude" width="44" height="44" />
      <span aria-hidden="true">Claude</span>
    </a>
    <a href="#" data-running>
      <img src="/blocks/dock-figma.png" alt="Figma" width="44" height="44" />
      <span aria-hidden="true">Figma</span>
    </a>
    <a href="#" data-running>
      <img src="/blocks/dock-designs.svg" alt="designs.here" width="44" height="44" />
      <span aria-hidden="true">designs.here</span>
    </a>
    <a href="#" data-running>
      <img src="/blocks/dock-chrome.png" alt="Chrome" width="44" height="44" />
      <span aria-hidden="true">Chrome</span>
    </a>
    <a href="#">
      <img src="/blocks/dock-spotify.png" alt="Spotify" width="44" height="44" />
      <span aria-hidden="true">Spotify</span>
    </a>
  </nav>
</section>
```

## 6. Styles and motion
Heavy stylesheet/shader (121 lines). Implement the layout, palette, and motion algorithm matching the preview.

Keyframes (verbatim):
```css
@keyframes dh-dock-hop {
  0%, 100% { transform: translateY(0); }
  40% { transform: translateY(-22%); }
  70% { transform: translateY(0); }
  85% { transform: translateY(-6%); }
}
```

## 7. SVGs and icons (verbatim)
None.

## 8. Assets
- `/blocks/dock-claude.png`
- `/blocks/dock-figma.png`
- `/blocks/dock-designs.svg`
- `/blocks/dock-chrome.png`
- `/blocks/dock-spotify.png`
- `/blocks/dock-light.jpg`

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
- It uses images that are not part of the code. Download each one into this project and update the path: https://sutrix.dev/blocks/dock-claude.png, https://sutrix.dev/blocks/dock-figma.png, https://sutrix.dev/blocks/dock-designs.svg, https://sutrix.dev/blocks/dock-chrome.png, https://sutrix.dev/blocks/dock-spotify.png, https://sutrix.dev/blocks/dock-light.jpg
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
