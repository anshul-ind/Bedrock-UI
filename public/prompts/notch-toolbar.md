# Notch toolbar

## 1. Goal and visual summary
A dark toolbar joined to the bottom edge by two curved feet, with buttons, their keyboard shortcuts and a search that opens in place, shown over a grainy sunlit scene. Category: Actions (full-width block).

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
<div class="dh-notch-frame">
  <div class="dh-notch-results" role="listbox" aria-label="Results" hidden>
    <a href="#" role="option" aria-selected="false">Dashboard <span>Page</span></a>
    <a href="#" role="option" aria-selected="false">Projects <span>Page</span></a>
    <a href="#" role="option" aria-selected="false">Invite a teammate <span>Action</span></a>
    <a href="#" role="option" aria-selected="false">Billing <span>Settings</span></a>
    <a href="#" role="option" aria-selected="false">Keyboard shortcuts <span>Help</span></a>
    <a href="#" role="option" aria-selected="false">Sign out <span>Action</span></a>
    <p hidden>Nothing matches that search.</p>
  </div>
  <div class="dh-notch" role="toolbar" aria-label="Quick actions">
    <div class="dh-notch-row">
      <button type="button" aria-label="Menu"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 4.5h10M3 8h7M3 11.5h4" /></svg></button>
      <button type="button" data-notch-search>Search <kbd>/</kbd></button>
      <i></i>
      <button type="button" aria-label="Previous"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3.5 5 8l4.5 4.5" /></svg></button>
      <button type="button" aria-label="Next"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5 11 8l-4.5 4.5" /></svg></button>
      <i></i>
      <button type="button">Copy <kbd>C</kbd></button>
    </div>
    <label class="dh-notch-field" hidden>
      <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="4.25" /><path d="M9.5 9.5 12.5 12.5" /></svg>
      <input type="text" placeholder="Search" aria-label="Search" autocomplete="off" spellcheck="false" />
      <button type="button" aria-label="Close search" data-notch-close><kbd>esc</kbd></button>
    </label>
  </div>
</div>
```

## 6. Styles and motion
Heavy stylesheet/shader (222 lines). Implement the layout, palette, and motion algorithm matching the preview.

Keyframes (verbatim):
```css
@keyframes dh-notch-in {
  from {
    opacity: 0;
    filter: blur(6px);
    scale: 0.97;
  }
}

@keyframes dh-notch-rise {
  from {
    opacity: 0;
    translate: -50% 8px;
  }
}
```

## 7. SVGs and icons (verbatim)
```html
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 4.5h10M3 8h7M3 11.5h4" /></svg>
```

```html
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3.5 5 8l4.5 4.5" /></svg>
```

```html
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5 11 8l-4.5 4.5" /></svg>
```

```html
<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="4.25" /><path d="M9.5 9.5 12.5 12.5" /></svg>
```

```html
<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
              <circle cx="6" cy="6" r="4.25" />
              <path d="M9.5 9.5 12.5 12.5" />
            </svg>
```

```html
<svg {...icon}><path d="M3 4.5h10M3 8h7M3 11.5h4" /></svg>
```

```html
<svg {...icon}><path d="M9.5 3.5 5 8l4.5 4.5" /></svg>
```

```html
<svg {...icon}><path d="M6.5 3.5 11 8l-4.5 4.5" /></svg>
```

## 8. Assets
- `/blocks/notch-beam.jpg`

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
- Keep the class names and the CSS as they are, so the design looks as it does in the Sutrix UI library.
- The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.
- It uses an image that is not part of the code. Download it into this project and update the path: https://sutrix.dev/blocks/notch-beam.jpg
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
