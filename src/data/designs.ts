// Licence: the designs in this file are under the designs.here licence
// (https://designs.here/licence/), not the MIT License that covers the site's code.
// See .github/LICENSING.md.
//
// The free designs. Each one is real, working code: the `html`, `css` and
// optional `js` below are exactly what the site renders in its previews and
// exactly what people copy.
//
// Blocks (kind: 'block') are full-width sections. They lay themselves out with
// container queries, so they respond to the space they are given, not the window.
//
// Conventions that make the previews adjustable:
// - Sizes are in `em`, so a design scales with its container's font-size.
// - Colours read CSS variables with a plain fallback, so a design works when
//   pasted anywhere and still follows the preview's light/dark and colour options.
//     --dh-accent / --dh-on-accent   the strong fill and the text on it
//     --dh-fg / --dh-bg              text and page colour
//     --dh-muted / --dh-faint        secondary and placeholder text
//     --dh-well / --dh-raised / --dh-edge   sunk fill, raised fill, hairline

import { backgrounds } from './backgrounds';
import { standaloneDesigns } from './standalone';

export type Group = 'Actions' | 'Controls' | 'Forms' | 'Status' | 'Blocks' | 'Backgrounds' | 'Emails' | 'Text' | 'Cursors';

export interface Design {
  slug: string;
  name: string;
  group: Group;
  /** A block is a full-width section (a hero, a pricing table). Everything else is a small piece. */
  kind?: 'block';
  /** For a block: the width it is drawn at before being scaled to fit (1200 unless set).
   *  Emails use 600, the usual width of a mail app's reading pane. */
  fit?: number;
  /** A Pro design: anyone can preview it, but its code is only given to members by the
   *  sign-in API. Its React source is not kept in this file at all. */
  pro?: boolean;
  description: string;
  /** Slugs of other designs this one is built with; their CSS is shown alongside its own. */
  uses?: string[];
  /** Someone else's work this design uses, credited on its page. */
  credit?: { label: string; href: string };
  /** Whether the Colour option does anything for this design. */
  hasAccent: boolean;
  html: string;
  /** For emails: the whole HTML document to copy, where `html` is only the part previewed. */
  htmlFile?: string;
  css: string;
  js?: string;
  react: string;
}

export const groups: Group[] = ['Actions', 'Controls', 'Forms', 'Status', 'Blocks', 'Text', 'Cursors', 'Backgrounds', 'Emails'];

const freeDesigns: Design[] = [
  {
    slug: 'button',
    name: 'Button',
    group: 'Actions',
    description: 'A solid button that squeezes slightly when pressed.',
    hasAccent: true,
    html: `<button class="dh-button" type="button">Continue</button>`,
    css: `.dh-button {
  display: inline-flex;
  align-items: center;
  height: 2.6em;
  padding: 0 1.15em;
  border: 0;
  border-radius: 0.65em;
  background: var(--dh-accent, var(--dh-fg, #171717));
  color: var(--dh-on-accent, var(--dh-bg, #fff));
  font-family: inherit;
  font-size: 1em;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.2);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-button:active {
  transform: scale(0.97);
}
.dh-button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}`,
    react: `import "./button.css";

export function Button({ children, ...props }) {
  return (
    <button className="dh-button" type="button" {...props}>
      {children}
    </button>
  );
}`,
  },
  {
    slug: 'rim-button',
    name: 'Rim button',
    group: 'Actions',
    description: 'A glossy button with a thin brushed-metal rim, in a colour and in white. The arrow nudges forward on hover.',
    hasAccent: true,
    html: `<div class="dh-rim-row">
  <button class="dh-rim-button" type="button">Start free trial<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <button class="dh-rim-button dh-rim-button--white" type="button">Book a demo</button>
</div>`,
    css: `.dh-rim-button {
  --dh-rim-button-colour: var(--dh-accent, #2f66e0);
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  height: 2.9em;
  padding: 0 1.15em;
  /* The rim: a strip of brushed metal showing round a fill that stops short of the edge. */
  border: 1.5px solid transparent;
  border-radius: 0.8em;
  background:
    linear-gradient(in oklab, color-mix(in oklab, var(--dh-rim-button-colour), #fff 18%), color-mix(in oklab, var(--dh-rim-button-colour), #000 24%)) padding-box,
    linear-gradient(in oklab 160deg, #fff 0%, #b7b9c1 26%, #f7f7f9 48%, #9a9ca5 72%, #e3e4e8 100%) border-box;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.35),
    inset 0 -1px 0 rgb(0 0 0 / 0.18),
    0 1px 2px rgb(0 0 0 / 0.12),
    0 0.7em 1.5em -0.7em color-mix(in srgb, var(--dh-rim-button-colour) 70%, #000);
  color: var(--dh-on-accent, #fff);
  font-family: inherit;
  font-size: 0.875em;
  font-weight: 550;
  line-height: 1;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1), filter 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rim-button svg {
  width: 1em;
  height: 1em;
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rim-button--white {
  background:
    linear-gradient(#fff, #f6f6f7) padding-box,
    linear-gradient(in oklab 160deg, #fff 0%, #b7b9c1 26%, #f7f7f9 48%, #9a9ca5 72%, #e3e4e8 100%) border-box;
  box-shadow:
    inset 0 1px 0 #fff,
    inset 0 -1px 0 rgb(0 0 0 / 0.04),
    0 1px 2px rgb(0 0 0 / 0.12),
    0 0.7em 1.5em -0.7em rgb(4 12 48 / 0.5);
  color: #151515;
  font-weight: 500;
}
.dh-rim-button:active {
  transform: scale(0.97);
}
.dh-rim-button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 3px;
}
@media (hover: hover) {
  .dh-rim-button:hover {
    filter: brightness(1.07);
  }
  .dh-rim-button--white:hover {
    filter: brightness(0.98);
  }
  .dh-rim-button:hover svg {
    transform: translateX(2px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-rim-button,
  .dh-rim-button svg {
    transition: none;
  }
}

/* The preview's layout. */
.dh-rim-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.7em;
}`,
    react: `import "./rim-button.css";

const arrow = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* white gives the pale version. withArrow adds the arrow that nudges forward on hover. */
export function RimButton({ white = false, withArrow = false, children, ...rest }) {
  return (
    <button className={"dh-rim-button" + (white ? " dh-rim-button--white" : "")} type="button" {...rest}>
      {children}
      {withArrow && arrow}
    </button>
  );
}`,
  },
  {
    slug: 'notch-toolbar',
    name: 'Notch toolbar',
    group: 'Actions',
    kind: 'block',
    fit: 720,
    description: 'A dark toolbar joined to the bottom edge by two curved feet, with buttons, their keyboard shortcuts and a search that opens in place, shown over a grainy sunlit scene.',
    hasAccent: false,
    html: `<div class="dh-notch-frame">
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
</div>`,
    css: `.dh-notch-frame {
  position: relative;
  aspect-ratio: 8 / 5;
  min-height: 200px;
  overflow: hidden;
  background: #f3ead8 url("/blocks/notch-beam.jpg") center / cover no-repeat;
}
.dh-notch {
  --fill: #1c1c1c;
  --flare: 12px;
  position: absolute;
  bottom: 0;
  left: 50%;
  height: 40px;
  box-sizing: border-box;
  padding: 0 8px;
  border-radius: 14px 14px 0 0;
  background: var(--fill);
  color: #fff;
  font-family: inherit;
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  translate: -50% 0;
  transition: width 440ms cubic-bezier(0.32, 0.72, 0, 1);
}
.dh-notch-row,
.dh-notch-field {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 100%;
  animation: dh-notch-in 260ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-notch-row[hidden],
.dh-notch-field[hidden],
.dh-notch-results[hidden],
.dh-notch-results [hidden] {
  display: none;
}
@keyframes dh-notch-in {
  from {
    opacity: 0;
    filter: blur(6px);
    scale: 0.97;
  }
}
.dh-notch-field {
  gap: 8px;
  padding: 0 0 0 6px;
}
.dh-notch-field > svg {
  flex: none;
  width: 14px;
  height: 14px;
  opacity: 0.6;
}
.dh-notch-field input {
  min-width: 0;
  flex: 1;
  height: 28px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  outline: none;
}
.dh-notch-field input::placeholder {
  color: rgb(255 255 255 / 0.5);
}
.dh-notch .dh-notch-field button {
  padding: 0 4px;
}

.dh-notch-results {
  position: absolute;
  bottom: 52px;
  left: 50%;
  display: grid;
  gap: 2px;
  max-height: 232px;
  box-sizing: border-box;
  overflow-y: auto;
  padding: 6px;
  border-radius: 12px;
  background: #1c1c1c;
  color: #fff;
  font-family: inherit;
  font-size: 12px;
  line-height: 18px;
  translate: -50% 0;
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1), 0 16px 32px -12px rgb(0 0 0 / 0.6);
  animation: dh-notch-rise 260ms cubic-bezier(0.23, 1, 0.32, 1);
}
@keyframes dh-notch-rise {
  from {
    opacity: 0;
    translate: -50% 8px;
  }
}
.dh-notch-results a {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 6px 10px;
  border-radius: 7px;
  color: inherit;
  text-decoration: none;
}
.dh-notch-results a[aria-selected="true"] {
  background: rgb(255 255 255 / 0.1);
}
.dh-notch-results span {
  color: rgb(255 255 255 / 0.5);
}
.dh-notch-results p {
  margin: 0;
  padding: 12px 10px;
  color: rgb(255 255 255 / 0.6);
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  .dh-notch,
  .dh-notch-row,
  .dh-notch-field,
  .dh-notch-results {
    transition: none;
    animation: none;
  }
}
.dh-notch::before,
.dh-notch::after {
  content: "";
  position: absolute;
  bottom: 0;
  width: var(--flare);
  height: var(--flare);
}
.dh-notch::before {
  right: 100%;
  background: radial-gradient(circle at 0 0, transparent calc(var(--flare) - 0.5px), var(--fill) var(--flare));
}
.dh-notch::after {
  left: 100%;
  background: radial-gradient(circle at 100% 0, transparent calc(var(--flare) - 0.5px), var(--fill) var(--flare));
}
.dh-notch button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 28px;
  height: 28px;
  padding: 0 4px 0 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1), transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-notch button:has(> svg:only-child) {
  padding: 0;
}
.dh-notch button:active {
  transform: scale(0.92);
}
.dh-notch button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
.dh-notch svg {
  width: 16px;
  height: 16px;
}
.dh-notch kbd {
  display: grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  box-sizing: border-box;
  padding: 0 5px;
  border-radius: 6px;
  background: rgb(255 255 255 / 0.16);
  font: 500 11px/1 inherit;
  font-family: inherit;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.22);
}
.dh-notch i {
  width: 1px;
  height: 16px;
  margin: 0 6px;
  background: rgb(255 255 255 / 0.18);
}
@media (hover: hover) {
  .dh-notch button:hover {
    background: rgb(255 255 255 / 0.1);
  }
}
@media (pointer: coarse) {
  .dh-notch {
    height: 52px;
  }
  .dh-notch button {
    min-width: 44px;
    height: 44px;
  }
  .dh-notch-field input {
    height: 44px;
    font-size: 16px;
  }
  .dh-notch-results {
    bottom: 64px;
  }
  .dh-notch-results a {
    padding: 12px 10px;
  }
}`,
    js: `document.querySelectorAll(".dh-notch-frame").forEach((frame) => {
  const notch = frame.querySelector(".dh-notch");
  if (!notch || notch.dataset.ready) return;
  notch.dataset.ready = "true";
  const row = notch.querySelector(".dh-notch-row");
  const field = notch.querySelector(".dh-notch-field");
  const input = field.querySelector("input");
  const trigger = notch.querySelector("[data-notch-search]");
  const results = frame.querySelector(".dh-notch-results");
  const options = [...results.querySelectorAll("a")];
  const empty = results.querySelector("p");
  let shown = options;
  let active = 0;

  const select = (index) => {
    active = shown.length ? (index + shown.length) % shown.length : -1;
    options.forEach((option) => option.setAttribute("aria-selected", String(option === shown[active])));
    shown[active]?.scrollIntoView({ block: "nearest" });
  };

  const filter = () => {
    const words = input.value.trim().toLowerCase();
    shown = options.filter((option) => {
      option.hidden = !option.textContent.toLowerCase().includes(words);
      return !option.hidden;
    });
    empty.hidden = shown.length > 0;
    select(0);
  };

  const slide = (from, to) => {
    notch.style.width = from + "px";
    notch.offsetWidth;
    notch.style.width = to + "px";
  };

  const open = () => {
    if (row.hidden) return input.focus();
    const from = notch.offsetWidth;
    const to = Math.min(380, frame.clientWidth - 48);
    row.hidden = true;
    field.hidden = false;
    results.hidden = false;
    results.style.width = to + "px";
    input.value = "";
    filter();
    slide(from, to);
    input.focus();
  };

  const close = () => {
    if (!field.hidden) {
      const from = notch.offsetWidth;
      field.hidden = true;
      results.hidden = true;
      row.hidden = false;
      notch.style.width = "";
      slide(from, notch.offsetWidth);
      trigger.focus();
    }
  };

  trigger.addEventListener("click", open);
  notch.querySelector("[data-notch-close]").addEventListener("click", close);
  notch.addEventListener("transitionend", () => row.hidden || (notch.style.width = ""));
  input.addEventListener("input", filter);
  options.forEach((option) => option.addEventListener("pointermove", () => select(shown.indexOf(option))));

  frame.addEventListener("keydown", (event) => {
    if (event.key === "/" && event.target !== input) {
      event.preventDefault();
      event.stopPropagation();
      open();
    }
    if (field.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      select(active + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter") {
      shown[active]?.click();
    }
  });

  frame.addEventListener("pointerdown", (event) => {
    if (!event.target.closest(".dh-notch, .dh-notch-results")) close();
  });
});`,
    react: `import { useEffect, useRef, useState } from "react";
import "./notch-toolbar.css";

const icon = { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const items = [
  { name: "Dashboard", kind: "Page" },
  { name: "Projects", kind: "Page" },
  { name: "Invite a teammate", kind: "Action" },
  { name: "Billing", kind: "Settings" },
  { name: "Keyboard shortcuts", kind: "Help" },
  { name: "Sign out", kind: "Action" },
];

export function NotchToolbar({ results = items, onPick }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef(null);

  const shown = results.filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  function start() {
    setQuery("");
    setActive(0);
    setOpen(true);
  }

  function keys(event) {
    if (event.key === "/" && event.target !== input.current) {
      event.preventDefault();
      start();
    }
    if (!open) return;
    if (event.key === "Escape") setOpen(false);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((value) => (shown.length ? (value + step + shown.length) % shown.length : 0));
    }
    if (event.key === "Enter" && shown[active]) onPick?.(shown[active]);
  }

  return (
    <div className="dh-notch-frame" onKeyDown={keys}>
      {open && (
        <div className="dh-notch-results" role="listbox" aria-label="Results" style={{ width: 380 }}>
          {shown.map((item, index) => (
            <a
              key={item.name}
              href="#"
              role="option"
              aria-selected={index === active}
              onPointerMove={() => setActive(index)}
              onClick={() => onPick?.(item)}
            >
              {item.name} <span>{item.kind}</span>
            </a>
          ))}
          {shown.length === 0 && <p>Nothing matches that search.</p>}
        </div>
      )}
      <div className="dh-notch" role="toolbar" aria-label="Quick actions" style={{ width: open ? 380 : undefined }}>
        {open ? (
          <label className="dh-notch-field">
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
              <circle cx="6" cy="6" r="4.25" />
              <path d="M9.5 9.5 12.5 12.5" />
            </svg>
            <input
              ref={input}
              type="text"
              placeholder="Search"
              aria-label="Search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
            />
            <button type="button" aria-label="Close search" onClick={() => setOpen(false)}><kbd>esc</kbd></button>
          </label>
        ) : (
          <div className="dh-notch-row">
            <button type="button" aria-label="Menu">
              <svg {...icon}><path d="M3 4.5h10M3 8h7M3 11.5h4" /></svg>
            </button>
            <button type="button" onClick={start}>Search <kbd>/</kbd></button>
            <i />
            <button type="button" aria-label="Previous">
              <svg {...icon}><path d="M9.5 3.5 5 8l4.5 4.5" /></svg>
            </button>
            <button type="button" aria-label="Next">
              <svg {...icon}><path d="M6.5 3.5 11 8l-4.5 4.5" /></svg>
            </button>
            <i />
            <button type="button">Copy <kbd>C</kbd></button>
          </div>
        )}
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'toggle',
    name: 'Toggle',
    group: 'Controls',
    description: 'An on and off switch with a sliding knob. Works with a click, a tap or the space bar.',
    hasAccent: true,
    html: `<button class="dh-toggle" type="button" role="switch" aria-checked="true" aria-label="Notifications">
  <span></span>
</button>`,
    css: `.dh-toggle {
  display: inline-flex;
  align-items: center;
  width: 3.7em;
  height: 2.15em;
  padding: 0.2em;
  border: 0;
  border-radius: 999px;
  background: var(--dh-edge, #d6d6d2);
  font-size: 1em;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-toggle span {
  width: 1.75em;
  height: 1.75em;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-toggle[aria-checked="true"] {
  background: var(--dh-accent, #2563ff);
}
.dh-toggle[aria-checked="true"] span {
  transform: translateX(1.55em);
}
.dh-toggle:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .dh-toggle span { transition: none; }
}`,
    js: `document.querySelectorAll(".dh-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const on = toggle.getAttribute("aria-checked") === "true";
    toggle.setAttribute("aria-checked", String(!on));
  });
});`,
    react: `import "./toggle.css";

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      className="dh-toggle"
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}`,
  },
  {
    slug: 'text-field',
    name: 'Text field',
    group: 'Forms',
    description: 'A labelled input that sits in a soft well, with a ring when focused by keyboard.',
    hasAccent: false,
    html: `<label class="dh-field">
  <span>Email</span>
  <input type="email" placeholder="name@studio.co" />
</label>`,
    css: `.dh-field {
  display: inline-flex;
  flex-direction: column;
  gap: 0.45em;
  color: var(--dh-fg, #171717);
  font-size: 1em;
  text-align: left;
}
.dh-field span {
  font-size: 0.85em;
  color: var(--dh-muted, #5c5c5c);
}
.dh-field input {
  width: 15em;
  height: 2.6em;
  padding: 0 0.85em;
  border: 0;
  border-radius: 0.65em;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-field input::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
.dh-field input:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}`,
    react: `import "./text-field.css";

export function TextField({ label, ...props }) {
  return (
    <label className="dh-field">
      <span>{label}</span>
      <input {...props} />
    </label>
  );
}`,
  },
  {
    slug: 'sign-in-card',
    name: 'Sign-in card',
    group: 'Forms',
    kind: 'block',
    fit: 640,
    description: 'A small sign-in card: a strip of your colour that breaks into dots, one email field and one button.',
    hasAccent: true,
    html: `<section class="dh-signcard">
  <form class="dh-signcard-card">
    <div class="dh-signcard-top"><svg viewBox="0 0 52 40" fill="currentColor" aria-hidden="true"><path d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z" /></svg></div>
    <div class="dh-signcard-body">
      <h2>Sign in</h2>
      <p>Enter your email and we will send you a sign-in link.</p>
      <label>
        <span>Email</span>
        <input type="email" name="email" placeholder="name@studio.co" autocomplete="email" required />
      </label>
      <button type="submit">Email me a sign-in link</button>
      <p class="dh-signcard-note" role="status" hidden></p>
    </div>
  </form>
</section>`,
    css: `.dh-signcard {
  display: grid;
  grid-template-columns: minmax(0, 340px);
  justify-content: center;
  padding: 56px 20px;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dh-signcard-card {
  --accent: var(--dh-accent, #2563ff);
  overflow: hidden;
  border-radius: 12px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}
.dh-signcard-top {
  height: 84px;
  padding: 18px 20px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  color: var(--dh-on-accent, #fff);
  -webkit-mask-image: linear-gradient(#000 46%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  mask-image: linear-gradient(#000 46%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  -webkit-mask-size: auto, 5px 5px;
  mask-size: auto, 5px 5px;
}
.dh-signcard-top svg {
  display: block;
  height: 20px;
}
.dh-signcard-body {
  display: grid;
  padding: 0 20px 20px;
}
.dh-signcard h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: -0.02em;
}
.dh-signcard p {
  margin: 2px 0 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-signcard label {
  display: grid;
  gap: 5px;
  margin: 18px 0 12px;
}
.dh-signcard label span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}
.dh-signcard input {
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signcard input::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
.dh-signcard input:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-signcard button {
  height: 32px;
  border: 0;
  border-radius: 7px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signcard button:active {
  transform: scale(0.98);
}
.dh-signcard button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
.dh-signcard .dh-signcard-note {
  margin-top: 10px;
  text-align: center;
}
.dh-signcard-note[hidden] {
  display: none;
}
@media (pointer: coarse) {
  .dh-signcard input,
  .dh-signcard button {
    height: 44px;
  }
  .dh-signcard input {
    font-size: 16px;
  }
}`,
    js: `document.querySelectorAll(".dh-signcard-card").forEach((form) => {
  if (form.dataset.ready) return;
  form.dataset.ready = "true";
  const note = form.querySelector(".dh-signcard-note");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    note.textContent = "Check " + form.elements.email.value.trim() + " for your link.";
    note.hidden = false;
  });
});`,
    react: `import { useState } from "react";
import "./sign-in-card.css";

export function SignInCard({ onSubmit }) {
  const [sentTo, setSentTo] = useState("");

  function send(event) {
    event.preventDefault();
    const email = event.currentTarget.elements.email.value.trim();
    onSubmit?.(email);
    setSentTo(email);
  }

  return (
    <section className="dh-signcard">
      <form className="dh-signcard-card" onSubmit={send}>
        <div className="dh-signcard-top">
          <svg viewBox="0 0 52 40" fill="currentColor" aria-hidden><path d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z" /></svg>
        </div>
        <div className="dh-signcard-body">
          <h2>Sign in</h2>
          <p>Enter your email and we will send you a sign-in link.</p>
          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="name@studio.co" autoComplete="email" required />
          </label>
          <button type="submit">Email me a sign-in link</button>
          {sentTo && <p className="dh-signcard-note" role="status">Check {sentTo} for your link.</p>}
        </div>
      </form>
    </section>
  );
}`,
  },
  {
    slug: 'segmented-control',
    name: 'Segmented control',
    group: 'Controls',
    description: 'Two or more choices in one track. The raised pill slides to the one you pick.',
    hasAccent: false,
    html: `<div class="dh-seg" role="radiogroup" aria-label="Billing">
  <button type="button" role="radio" aria-checked="true">Monthly</button>
  <button type="button" role="radio" aria-checked="false">Yearly</button>
</div>`,
    css: `.dh-seg {
  position: relative;
  display: inline-flex;
  padding: 0.22em;
  border-radius: 0.75em;
  background: var(--dh-well, #ededeb);
  font-size: 1em;
}
.dh-seg button {
  position: relative;
  z-index: 1;
  height: 2em;
  padding: 0 0.9em;
  border: 0;
  border-radius: 0.52em;
  background: transparent;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-seg button[aria-checked="true"] {
  color: var(--dh-fg, #171717);
}
.dh-seg::before,
.dh-seg:not([data-ready]) button[aria-checked="true"] {
  background: var(--dh-raised, #fff);
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.12);
}
.dh-seg[data-ready]::before {
  content: "";
  position: absolute;
  top: 0.22em;
  bottom: 0.22em;
  left: 0;
  width: var(--dh-seg-width);
  border-radius: 0.52em;
  transform: translateX(var(--dh-seg-left));
  transition:
    transform 380ms cubic-bezier(0.3, 1.25, 0.4, 1),
    width 380ms cubic-bezier(0.3, 1.25, 0.4, 1);
}
.dh-seg[data-still]::before {
  transition: none;
}
.dh-seg button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}
@media (prefers-reduced-motion: reduce) {
  .dh-seg::before { transition: none; }
}`,
    js: `document.querySelectorAll(".dh-seg").forEach((group) => {
  const buttons = [...group.querySelectorAll("button")];

  const place = (animate) => {
    const picked = group.querySelector('[aria-checked="true"]');
    if (!picked) return;
    group.toggleAttribute("data-still", !animate);
    group.style.setProperty("--dh-seg-left", picked.offsetLeft + "px");
    group.style.setProperty("--dh-seg-width", picked.offsetWidth + "px");
    group.setAttribute("data-ready", "");
  };

  group.addEventListener("click", (event) => {
    const picked = event.target.closest("button");
    if (!picked) return;
    buttons.forEach((button) => button.setAttribute("aria-checked", String(button === picked)));
    place(true);
  });

  place(false);
  new ResizeObserver(() => place(false)).observe(group);
});`,
    react: `import { useLayoutEffect, useRef } from "react";
import "./segmented-control.css";

export function SegmentedControl({ options, value, onChange, label }) {
  const group = useRef(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const element = group.current;
    const place = (animate) => {
      const picked = element.querySelector('[aria-checked="true"]');
      if (!picked) return;
      element.toggleAttribute("data-still", !animate);
      element.style.setProperty("--dh-seg-left", picked.offsetLeft + "px");
      element.style.setProperty("--dh-seg-width", picked.offsetWidth + "px");
      element.setAttribute("data-ready", "");
    };
    place(!first.current);
    first.current = false;
    const watcher = new ResizeObserver(() => place(false));
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [value]);

  return (
    <div className="dh-seg" role="radiogroup" aria-label={label} ref={group}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    slug: 'badge',
    name: 'Badge',
    group: 'Status',
    description: 'A small round label for a status, in neutral, green and blue.',
    hasAccent: false,
    html: `<span class="dh-badge dh-badge--green">Live</span>
<span class="dh-badge">Draft</span>
<span class="dh-badge dh-badge--blue">Beta</span>`,
    css: `.dh-badge {
  display: inline-flex;
  align-items: center;
  height: 1.7em;
  padding: 0 0.65em;
  border-radius: 999px;
  background: var(--dh-raised, #fff);
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.88em;
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 0 0 1px rgb(23 23 23 / 0.08), 0 1px 2px rgb(23 23 23 / 0.1);
}
.dh-badge--green {
  background: #e2f4e6;
  color: #1c7a3a;
  box-shadow: 0 0 0 1px rgb(28 122 58 / 0.14);
}
.dh-badge--blue {
  background: #e6edff;
  color: #1d4ed8;
  box-shadow: 0 0 0 1px rgb(29 78 216 / 0.14);
}`,
    react: `import "./badge.css";

export function Badge({ tone, children }) {
  const className = tone ? "dh-badge dh-badge--" + tone : "dh-badge";
  return <span className={className}>{children}</span>;
}`,
  },
  {
    slug: 'status-dot',
    name: 'Status dot',
    group: 'Status',
    description: 'A small dot with a label for the state of something: live, waiting, down or off. The live one pulses.',
    hasAccent: false,
    html: `<div class="dh-status-row">
  <span class="dh-status" data-state="live">Operational</span>
  <span class="dh-status" data-state="wait">Deploying</span>
  <span class="dh-status" data-state="down">Down</span>
  <span class="dh-status" data-state="off">Paused</span>
</div>`,
    css: `.dh-status-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5em;
}
.dh-status {
  --dot: #8a8a8a;
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  color: var(--dh-fg, #171717);
  font-size: 0.875em;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.dh-status::before {
  content: "";
  width: 0.4em;
  height: 0.4em;
  border-radius: 50%;
  background: var(--dot);
}
.dh-status[data-state="live"] {
  --dot: #1fa750;
}
.dh-status[data-state="wait"] {
  --dot: #e39b0b;
}
.dh-status[data-state="down"] {
  --dot: #d92d20;
}
.dh-status[data-state="off"] {
  color: var(--dh-muted, #5c5c5c);
}
.dh-status[data-state="live"]::before {
  animation: dh-status-pulse 2s cubic-bezier(0.23, 1, 0.32, 1) infinite;
}
@keyframes dh-status-pulse {
  from {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--dot) 45%, transparent);
  }
  to {
    box-shadow: 0 0 0 0.4em color-mix(in srgb, var(--dot) 0%, transparent);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-status[data-state="live"]::before {
    animation: none;
  }
}`,
    react: `import "./status-dot.css";

export function Status({ state = "live", children }) {
  return (
    <span className="dh-status" data-state={state}>
      {children}
    </span>
  );
}

export function Example() {
  return (
    <div className="dh-status-row">
      <Status state="live">Operational</Status>
      <Status state="wait">Deploying</Status>
      <Status state="down">Down</Status>
      <Status state="off">Paused</Status>
    </div>
  );
}`,
  },
  {
    slug: 'progress-bar',
    name: 'Progress bar',
    group: 'Status',
    description: 'A labelled bar that fills as something completes, with the figure beside it.',
    hasAccent: true,
    html: `<div class="dh-progress">
  <div class="dh-progress-head">
    <span>Uploading 3 files</span>
    <span>64%</span>
  </div>
  <div class="dh-progress-track" role="progressbar" aria-label="Uploading 3 files" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64">
    <i style="width: 64%"></i>
  </div>
</div>`,
    css: `.dh-progress {
  width: 15em;
  color: var(--dh-fg, #171717);
  font-size: 1em;
}
.dh-progress-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.6em;
  font-size: 0.85em;
  letter-spacing: -0.01em;
}
.dh-progress-head span:last-child {
  color: var(--dh-muted, #5c5c5c);
  font-variant-numeric: tabular-nums;
}
.dh-progress-track {
  height: 0.25em;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dh-well, #ededeb);
}
.dh-progress-track i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--dh-accent, var(--dh-fg, #171717));
  transition: width 320ms cubic-bezier(0.32, 0.72, 0, 1);
}
@media (prefers-reduced-motion: reduce) {
  .dh-progress-track i {
    transition: none;
  }
}`,
    react: `import "./progress-bar.css";

export function ProgressBar({ label, value }) {
  const percent = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="dh-progress">
      <div className="dh-progress-head">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="dh-progress-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <i style={{ width: percent + "%" }} />
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'notice',
    name: 'Notice',
    group: 'Status',
    description: 'A quiet line of text with a coloured dot, for something worth knowing: done, be careful, or gone wrong.',
    hasAccent: false,
    html: `<div class="dh-notice-stack">
  <p class="dh-notice" data-kind="good"><span><b>Saved.</b> Your changes are live.</span></p>
  <p class="dh-notice" data-kind="warn"><span><b>Trial ends in 3 days.</b> Add a card to keep going.</span></p>
  <p class="dh-notice" data-kind="bad"><span><b>Payment failed.</b> Check the card and try again.</span></p>
</div>`,
    css: `.dh-notice-stack {
  display: grid;
  gap: 0.4em;
  width: 18em;
  max-width: 100%;
}
.dh-notice {
  --hue: #8a8a8a;
  display: flex;
  gap: 0.65em;
  margin: 0;
  padding: 0.55em 0.8em;
  border-radius: 0.6em;
  background: var(--dh-well, #ededeb);
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.875em;
  line-height: 1.45;
  text-align: left;
}
.dh-notice::before {
  content: "";
  flex: none;
  width: 0.45em;
  height: 0.45em;
  margin-top: 0.5em;
  border-radius: 50%;
  background: var(--hue);
}
.dh-notice b {
  color: var(--dh-fg, #171717);
  font-weight: 500;
}
.dh-notice[data-kind="good"] {
  --hue: #1fa750;
}
.dh-notice[data-kind="warn"] {
  --hue: #e39b0b;
}
.dh-notice[data-kind="bad"] {
  --hue: #d92d20;
}`,
    react: `import "./notice.css";

export function Notice({ kind, title, children }) {
  return (
    <p className="dh-notice" data-kind={kind} role={kind === "bad" ? "alert" : "status"}>
      <span>
        {title && <b>{title} </b>}
        {children}
      </span>
    </p>
  );
}

export function Example() {
  return (
    <div className="dh-notice-stack">
      <Notice kind="good" title="Saved.">Your changes are live.</Notice>
      <Notice kind="warn" title="Trial ends in 3 days.">Add a card to keep going.</Notice>
      <Notice kind="bad" title="Payment failed.">Check the card and try again.</Notice>
    </div>
  );
}`,
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    group: 'Status',
    description: 'A ring that turns while something loads, on its own or inside a button.',
    hasAccent: true,
    html: `<div class="dh-spinner-row">
  <span class="dh-spinner" role="status" aria-label="Loading"></span>
  <button class="dh-spinner-button" type="button" disabled>
    <span class="dh-spinner"></span>
    Saving…
  </button>
</div>`,
    css: `.dh-spinner-row {
  display: flex;
  align-items: center;
  gap: 1.5em;
}
.dh-spinner {
  display: inline-block;
  width: 1em;
  height: 1em;
  border: 0.11em solid color-mix(in srgb, currentColor 18%, transparent);
  border-top-color: currentColor;
  border-radius: 50%;
  color: var(--dh-accent, var(--dh-fg, #171717));
  animation: dh-spinner-turn 700ms linear infinite;
}
@keyframes dh-spinner-turn {
  to {
    rotate: 360deg;
  }
}
.dh-spinner-button {
  display: inline-flex;
  align-items: center;
  gap: 0.55em;
  height: 2.6em;
  padding: 0 1.15em;
  border: 0;
  border-radius: 0.65em;
  background: var(--dh-accent, var(--dh-fg, #171717));
  color: var(--dh-on-accent, var(--dh-bg, #fff));
  font-family: inherit;
  font-size: 1em;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.dh-spinner-button .dh-spinner {
  width: 0.9em;
  height: 0.9em;
  color: inherit;
}
@media (prefers-reduced-motion: reduce) {
  .dh-spinner {
    animation-duration: 2.4s;
  }
}`,
    react: `import "./spinner.css";

export function Spinner({ label = "Loading" }) {
  return <span className="dh-spinner" role="status" aria-label={label} />;
}

export function SavingButton({ children = "Saving…" }) {
  return (
    <button className="dh-spinner-button" type="button" disabled>
      <span className="dh-spinner" />
      {children}
    </button>
  );
}`,
  },
  {
    slug: 'dot-matrix',
    name: 'Dot matrix loader',
    group: 'Status',
    description: 'A five by five grid of dots that lights up in patterns while an AI thinks: rings, a spiral, a scan, a wave, writing and sparks. CSS only.',
    hasAccent: true,
    html: `<div class="dh-matrix-set">
  <span class="dh-matrix" data-kind="think" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="spiral" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="scan" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="wave" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="write" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="spark" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
</div>`,
    css: `/* Twenty-five dots. Each one knows its column (--x), its row (--y) and its place along
   a spiral (--s); a pattern is nothing more than a rule for when each dot lights up.
   Only opacity and size change, which a browser can animate without redrawing anything. */
.dh-matrix {
  --dh-matrix-colour: var(--dh-accent, #2563ff);
  --dh-matrix-time: 1.6s;
  display: inline-grid;
  grid-template-columns: repeat(5, 0.3em);
  gap: 0.2em;
}
.dh-matrix i {
  width: 0.3em;
  height: 0.3em;
  border-radius: 50%;
  background: var(--dh-matrix-colour);
  opacity: 0.16;
  transform: scale(0.72);
  animation: dh-matrix-on var(--dh-matrix-time) cubic-bezier(0.4, 0, 0.2, 1) infinite;
  /* Counted back from the start, so the pattern is already running when it appears. */
  animation-delay: calc(var(--dh-matrix-wait, 0s) - var(--dh-matrix-time) * 2);
}
@keyframes dh-matrix-on {
  0%,
  55%,
  100% {
    opacity: 0.16;
    transform: scale(0.72);
  }
  22% {
    opacity: 1;
    transform: scale(1.08);
  }
}
/* Think: rings spreading out from the middle. */
.dh-matrix[data-kind="think"] i {
  --dh-matrix-wait: calc(hypot(var(--x) - 2, var(--y) - 2) * 0.16s);
}
/* Spiral: one light winding its way in, with a tail. */
.dh-matrix[data-kind="spiral"] i {
  --dh-matrix-wait: calc(var(--s) * 0.064s);
}
/* Scan: a column of light passing left to right. */
.dh-matrix[data-kind="scan"] i {
  --dh-matrix-wait: calc(var(--x) * 0.13s);
}
/* Wave: a diagonal sweep from one corner to the other. */
.dh-matrix[data-kind="wave"] i {
  --dh-matrix-wait: calc((var(--x) + var(--y)) * 0.1s);
}
/* Write: dot after dot, row after row, like text arriving. */
.dh-matrix[data-kind="write"] i {
  --dh-matrix-wait: calc((var(--y) * 5 + var(--x)) * 0.064s);
}
/* Spark: dots twinkling in no obvious order. */
.dh-matrix[data-kind="spark"] {
  --dh-matrix-time: 1.3s;
}
.dh-matrix[data-kind="spark"] i {
  --dh-matrix-wait: calc(mod(var(--x) * 7 + var(--y) * 13 + var(--s) * 3, 11) * 0.118s);
}
/* With motion turned down, the whole grid only breathes. */
@media (prefers-reduced-motion: reduce) {
  .dh-matrix i {
    opacity: 0.5;
    transform: none;
    animation: none;
  }
  .dh-matrix {
    animation: dh-matrix-breathe 2s ease-in-out infinite alternate;
  }
}
@keyframes dh-matrix-breathe {
  to {
    opacity: 0.5;
  }
}

/* The preview's layout. */
.dh-matrix-set {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.6em 1.8em;
  max-width: 11.5em;
  font-size: 1.4em;
}`,
    react: `import "./dot-matrix.css";

/* Where a spiral from the top left corner reaches each dot of a 5 by 5 grid. */
const spiral = [0, 1, 2, 3, 4, 15, 16, 17, 18, 5, 14, 23, 24, 19, 6, 13, 22, 21, 20, 7, 12, 11, 10, 9, 8];

/* kind is "think", "spiral", "scan", "wave", "write" or "spark". Its size follows the
   font size around it, and its colour can be set with the --dh-matrix-colour variable. */
export function DotMatrix({ kind = "think", label = "Loading" }) {
  return (
    <span className="dh-matrix" data-kind={kind} role="status" aria-label={label}>
      {spiral.map((place, i) => (
        <i key={i} style={{ "--x": i % 5, "--y": Math.floor(i / 5), "--s": place }} />
      ))}
    </span>
  );
}`,
  },
  {
    slug: 'boat-loader',
    name: 'Boat loader',
    group: 'Status',
    description: 'The designs.here boat, drawn in squares and turning in three dimensions while something loads. CSS only.',
    hasAccent: true,
    html: `<div class="dh-boat" role="status" aria-label="Loading">
  <div class="dh-boat-model" aria-hidden="true">
    <i class="dh-boat-side"></i>
    <i class="dh-boat-front"></i>
    <i class="dh-boat-deck"></i>
  </div>
  <span class="dh-boat-sea" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
</div>`,
    css: `.dh-boat {
  /* One square of the boat. Whole pixels, so the squares meet without gaps. */
  --u: 0.25em;
  --u: round(0.25em, 1px);
  --dh-boat-sail: var(--dh-accent, #2563ff);
  --dh-boat-jib: color-mix(in srgb, var(--dh-boat-sail) 45%, var(--dh-bg, #fff));
  --dh-boat-deck: color-mix(in srgb, var(--dh-fg, #171717) 78%, var(--dh-bg, #fff));
  display: inline-grid;
  justify-items: center;
  gap: calc(var(--u) * 2);
  perspective: 40em;
}
/* The boat is three flat drawings that cross each other: one from the side, one
   from the front and the deck from above. Turning them together reads as solid. */
.dh-boat-model {
  position: relative;
  width: calc(var(--u) * 16);
  height: calc(var(--u) * 13);
  transform-style: preserve-3d;
  transform-origin: calc(var(--u) * 7.5) 50%;
  animation: dh-boat-spin 3.2s linear infinite;
}
.dh-boat-model i {
  position: absolute;
  top: 0;
  left: 0;
}
/* Each drawing is one hidden square whose shadows are the pixels. The square sits
   one step up and left of the drawing, so every pixel is a shadow. */
.dh-boat-model i::before {
  content: "";
  position: absolute;
  top: calc(var(--u) * -1);
  left: calc(var(--u) * -1);
  width: var(--u);
  height: var(--u);
}
.dh-boat-side::before {
  box-shadow:
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 3) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 4) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 5) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 6) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 7) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 8) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 9) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 10) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-fg, #171717),
    calc(var(--u) * 10) calc(var(--u) * 1) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 3) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 4) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 4) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 5) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 5) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 5) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 12) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 12) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 13) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 12) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 13) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 12) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 13) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 14) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 7) calc(var(--u) * 5) var(--dh-boat-jib),
    calc(var(--u) * 6) calc(var(--u) * 6) var(--dh-boat-jib),
    calc(var(--u) * 7) calc(var(--u) * 6) var(--dh-boat-jib),
    calc(var(--u) * 5) calc(var(--u) * 7) var(--dh-boat-jib),
    calc(var(--u) * 6) calc(var(--u) * 7) var(--dh-boat-jib),
    calc(var(--u) * 7) calc(var(--u) * 7) var(--dh-boat-jib),
    calc(var(--u) * 4) calc(var(--u) * 8) var(--dh-boat-jib),
    calc(var(--u) * 5) calc(var(--u) * 8) var(--dh-boat-jib),
    calc(var(--u) * 6) calc(var(--u) * 8) var(--dh-boat-jib),
    calc(var(--u) * 7) calc(var(--u) * 8) var(--dh-boat-jib),
    calc(var(--u) * 3) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 4) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 5) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 6) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 7) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 2) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 5) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 6) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 7) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 10) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 11) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 12) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 13) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 14) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 15) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 5) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 6) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 7) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 10) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 11) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 12) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 13) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 14) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 5) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 6) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 7) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 10) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 11) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 12) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 13) calc(var(--u) * 13) var(--dh-fg, #171717);
}
.dh-boat-front {
  left: calc(var(--u) * 5) !important;
  width: calc(var(--u) * 5);
  height: calc(var(--u) * 13);
  transform: rotateY(90deg);
}
.dh-boat-front::before {
  box-shadow:
    calc(var(--u) * 3) calc(var(--u) * 1) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 2) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 3) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 4) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 5) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 10) var(--dh-fg, #171717),
    calc(var(--u) * 1) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 2) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 5) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 2) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 2) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 13) var(--dh-fg, #171717);
}
.dh-boat-deck {
  top: calc(var(--u) * 8) !important;
  left: calc(var(--u) * 1) !important;
  width: calc(var(--u) * 14);
  height: calc(var(--u) * 5);
  transform: rotateX(90deg);
}
.dh-boat-deck::before {
  box-shadow:
    calc(var(--u) * 3) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 2) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 3) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 13) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 1) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 2) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 3) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 13) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 14) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 2) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 3) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 13) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 3) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 5) var(--dh-boat-deck);
}
@keyframes dh-boat-spin {
  from { transform: rotateX(-16deg) rotateY(0deg); }
  to { transform: rotateX(-16deg) rotateY(360deg); }
}
/* The sea: five squares that light up one after another. */
.dh-boat-sea {
  display: flex;
  gap: var(--u);
}
.dh-boat-sea i {
  width: var(--u);
  height: var(--u);
  background: var(--dh-boat-sail);
  opacity: 0.2;
  animation: dh-boat-wave 1s steps(1) infinite;
}
.dh-boat-sea i:nth-child(2) { animation-delay: 0.2s; }
.dh-boat-sea i:nth-child(3) { animation-delay: 0.4s; }
.dh-boat-sea i:nth-child(4) { animation-delay: 0.6s; }
.dh-boat-sea i:nth-child(5) { animation-delay: 0.8s; }
@keyframes dh-boat-wave {
  0%, 40% { opacity: 1; }
  41%, 100% { opacity: 0.2; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-boat-model { animation-duration: 16s; }
  .dh-boat-sea i { animation-duration: 3s; }
}`,
    react: `import "./boat-loader.css";

export function BoatLoader({ label = "Loading" }) {
  return (
    <div className="dh-boat" role="status" aria-label={label}>
      <div className="dh-boat-model" aria-hidden>
        <i className="dh-boat-side" />
        <i className="dh-boat-front" />
        <i className="dh-boat-deck" />
      </div>
      <span className="dh-boat-sea" aria-hidden>
        <i /><i /><i /><i /><i />
      </span>
    </div>
  );
}`,
  },
  {
    slug: 'boat-loaders',
    name: 'Boat loaders',
    group: 'Status',
    description: 'Four more ways to wait with the boat: rocking on a sliding sea, being built piece by piece, a fleet of three taking turns, and a crossing that fills a line. CSS only.',
    hasAccent: true,
    html: `<div class="dh-sail-set">
  <div class="dh-sail dh-sail--swell" role="status" aria-label="Loading">
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <span class="dh-sail-sea" aria-hidden="true"></span>
  </div>
  <div class="dh-sail dh-sail--build" role="status" aria-label="Loading">
    <span class="dh-sail-kit" aria-hidden="true">
      <i class="dh-sail-hull"></i>
      <i class="dh-sail-mast"></i>
      <i class="dh-sail-jib"></i>
      <i class="dh-sail-main"></i>
    </span>
  </div>
  <div class="dh-sail dh-sail--fleet" role="status" aria-label="Loading">
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <i class="dh-sail-boat" aria-hidden="true"></i>
  </div>
  <div class="dh-sail dh-sail--voyage" role="status" aria-label="Loading">
    <span class="dh-sail-route" aria-hidden="true"><i class="dh-sail-boat"></i></span>
  </div>
</div>`,
    css: `.dh-sail {
  /* One square of the boat. Whole pixels, so the squares meet without gaps. */
  --u: 0.25em;
  --u: round(0.25em, 1px);
  --dh-sail-ink: var(--dh-fg, #171717);
  --dh-sail-main: var(--dh-accent, #2563ff);
  --dh-sail-jib: color-mix(in srgb, var(--dh-sail-main) 45%, var(--dh-bg, #fff));
  display: inline-grid;
  justify-items: center;
}
/* The boat is one hidden square whose shadows are the pixels. The square sits one
   step up and left of the drawing, so every pixel is a shadow. */
.dh-sail :where(i) {
  position: relative;
  display: block;
  width: calc(var(--u) * 16);
  height: calc(var(--u) * 13);
}
.dh-sail :where(i)::before {
  position: absolute;
  top: calc(var(--u) * -1);
  left: calc(var(--u) * -1);
  width: var(--u);
  height: var(--u);
  content: "";
}
.dh-sail-boat::before {
  box-shadow:
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 3) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 4) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 5) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 6) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 7) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 8) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 9) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 10) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 3) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 4) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 4) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 14) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 7) calc(var(--u) * 5) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 6) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 6) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 4) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 3) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 4) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 2) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 3) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 14) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 15) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 3) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 14) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 13) var(--dh-sail-ink);
}

/* 1. Swell: the boat rocks on a sea that keeps sliding under it. */
.dh-sail--swell .dh-sail-boat {
  transform-origin: 50% 100%;
  animation: dh-sail-rock 1.8s ease-in-out infinite alternate;
}
.dh-sail-sea {
  position: relative;
  width: calc(var(--u) * 22);
  height: calc(var(--u) * 2);
  margin-top: calc(var(--u) * -1);
  overflow: hidden;
}
.dh-sail-sea::before {
  position: absolute;
  top: calc(var(--u) * -1);
  left: calc(var(--u) * -1);
  width: var(--u);
  height: var(--u);
  box-shadow:
    calc(var(--u) * 1) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 1) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 2) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 3) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 4) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 4) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 5) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 7) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 10) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 13) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 14) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 15) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 16) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 16) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 17) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 17) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 18) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 19) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 20) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 20) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 21) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 21) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 22) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 23) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 24) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 24) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 25) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 25) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 26) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 27) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 28) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 28) calc(var(--u) * 2) var(--dh-sail-jib);
  content: "";
  animation: dh-sail-slide 0.9s linear infinite;
}
@keyframes dh-sail-rock {
  from {
    transform: translateY(calc(var(--u) * 0.5)) rotate(-5deg);
  }
  to {
    transform: translateY(calc(var(--u) * -0.5)) rotate(5deg);
  }
}
@keyframes dh-sail-slide {
  to {
    transform: translateX(calc(var(--u) * -4));
  }
}

/* 2. Build: the hull arrives, the mast goes up, the sails unfurl, and it sails off. */
.dh-sail-kit {
  position: relative;
  display: block;
  width: calc(var(--u) * 16);
  height: calc(var(--u) * 13);
  animation: dh-sail-leave 3.6s cubic-bezier(0.6, 0, 0.8, 0.4) infinite;
}
.dh-sail-kit i {
  position: absolute;
  inset: 0;
  animation: 3.6s cubic-bezier(0.23, 1, 0.32, 1) infinite both;
}
.dh-sail-hull::before {
  box-shadow:
    calc(var(--u) * 2) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 3) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 14) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 15) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 3) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 14) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 13) var(--dh-sail-ink);
}
.dh-sail-mast::before {
  box-shadow:
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 3) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 4) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 5) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 6) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 7) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 8) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 9) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 10) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 1) var(--dh-sail-ink);
}
.dh-sail-jib::before {
  box-shadow:
    calc(var(--u) * 7) calc(var(--u) * 5) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 6) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 6) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 4) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 3) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 4) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 9) var(--dh-sail-jib);
}
.dh-sail-main::before {
  box-shadow:
    calc(var(--u) * 9) calc(var(--u) * 3) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 4) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 4) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 14) calc(var(--u) * 9) var(--dh-sail-main);
}
.dh-sail-hull {
  animation-name: dh-sail-hull;
}
/* The mast grows from the deck, and each sail opens out from the mast. */
.dh-sail-mast {
  transform-origin: 50% calc(var(--u) * 10);
  animation-name: dh-sail-mast;
}
.dh-sail-jib {
  transform-origin: calc(var(--u) * 7) 50%;
  animation-name: dh-sail-jib;
}
.dh-sail-main {
  transform-origin: calc(var(--u) * 8) 50%;
  animation-name: dh-sail-main;
}
@keyframes dh-sail-hull {
  0% {
    opacity: 0;
    transform: translateY(calc(var(--u) * 3));
  }
  14%,
  100% {
    opacity: 1;
    transform: none;
  }
}
@keyframes dh-sail-mast {
  0%,
  12% {
    transform: scaleY(0);
  }
  30%,
  100% {
    transform: none;
  }
}
@keyframes dh-sail-jib {
  0%,
  28% {
    transform: scaleX(0);
  }
  46%,
  100% {
    transform: none;
  }
}
@keyframes dh-sail-main {
  0%,
  40% {
    transform: scaleX(0);
  }
  60%,
  100% {
    transform: none;
  }
}
@keyframes dh-sail-leave {
  0%,
  78% {
    opacity: 1;
    transform: none;
  }
  100% {
    opacity: 0;
    transform: translateX(calc(var(--u) * 10));
  }
}

/* 3. Fleet: three small boats lifting one after another, like three dots. */
.dh-sail--fleet {
  --u: 0.125em;
  --u: round(0.125em, 1px);
  grid-auto-flow: column;
  gap: calc(var(--u) * 5);
}
.dh-sail--fleet .dh-sail-boat {
  transform-origin: 50% 100%;
  animation: dh-sail-hop 1.2s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}
.dh-sail--fleet .dh-sail-boat:nth-child(2) {
  animation-delay: 0.16s;
}
.dh-sail--fleet .dh-sail-boat:nth-child(3) {
  animation-delay: 0.32s;
}
@keyframes dh-sail-hop {
  0%,
  60%,
  100% {
    opacity: 0.4;
    transform: none;
  }
  30% {
    opacity: 1;
    transform: translateY(calc(var(--u) * -5)) rotate(-8deg);
  }
}

/* 4. Voyage: a small boat crosses, and the line behind it fills like a progress bar. */
.dh-sail--voyage {
  --u: 0.125em;
  --u: round(0.125em, 1px);
}
.dh-sail-route {
  position: relative;
  display: block;
  width: calc(var(--u) * 64);
  height: calc(var(--u) * 18);
  overflow: hidden;
  background: linear-gradient(color-mix(in srgb, var(--dh-sail-ink) 12%, transparent) 0 0) bottom / 100% var(--u) no-repeat;
}
.dh-sail-route::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: var(--u);
  background: var(--dh-sail-main);
  transform-origin: left;
  content: "";
  animation: dh-sail-fill 3.4s linear infinite;
}
.dh-sail-route .dh-sail-boat {
  position: absolute;
  bottom: calc(var(--u) * 2);
  left: 0;
  animation: dh-sail-cross 3.4s linear infinite;
}
@keyframes dh-sail-cross {
  0% {
    transform: translateX(calc(var(--u) * -17)) rotate(-3deg);
  }
  25% {
    transform: translateX(calc(var(--u) * 3)) rotate(3deg);
  }
  50% {
    transform: translateX(calc(var(--u) * 24)) rotate(-3deg);
  }
  75% {
    transform: translateX(calc(var(--u) * 44)) rotate(3deg);
  }
  100% {
    transform: translateX(calc(var(--u) * 65)) rotate(-3deg);
  }
}
@keyframes dh-sail-fill {
  0% {
    transform: scaleX(0);
  }
  88% {
    opacity: 1;
    transform: scaleX(1);
  }
  100% {
    opacity: 0;
    transform: scaleX(1);
  }
}

/* With motion turned down, each loader only breathes. */
@media (prefers-reduced-motion: reduce) {
  .dh-sail *,
  .dh-sail *::before,
  .dh-sail *::after {
    animation: none !important;
  }
  .dh-sail {
    animation: dh-sail-breathe 2s ease-in-out infinite alternate;
  }
}
@keyframes dh-sail-breathe {
  to {
    opacity: 0.5;
  }
}

/* The preview's layout. */
.dh-sail-set {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: center;
  gap: 2.5em 3.5em;
}`,
    react: `import "./boat-loaders.css";

const inside = {
  swell: (
    <>
      <i className="dh-sail-boat" aria-hidden="true" />
      <span className="dh-sail-sea" aria-hidden="true" />
    </>
  ),
  build: (
    <span className="dh-sail-kit" aria-hidden="true">
      <i className="dh-sail-hull" />
      <i className="dh-sail-mast" />
      <i className="dh-sail-jib" />
      <i className="dh-sail-main" />
    </span>
  ),
  fleet: (
    <>
      <i className="dh-sail-boat" aria-hidden="true" />
      <i className="dh-sail-boat" aria-hidden="true" />
      <i className="dh-sail-boat" aria-hidden="true" />
    </>
  ),
  voyage: (
    <span className="dh-sail-route" aria-hidden="true">
      <i className="dh-sail-boat" />
    </span>
  ),
};

/* kind is "swell", "build", "fleet" or "voyage". Its size follows the font size around it. */
export function BoatLoader({ kind = "swell", label = "Loading" }) {
  return (
    <div className={"dh-sail dh-sail--" + kind} role="status" aria-label={label}>
      {inside[kind]}
    </div>
  );
}`,
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    group: 'Status',
    description: 'Grey placeholder shapes that shimmer where content is about to appear.',
    hasAccent: false,
    html: `<div class="dh-skeleton" role="status" aria-label="Loading">
  <i class="dh-skeleton-circle"></i>
  <div>
    <i style="width: 45%"></i>
    <i style="width: 90%"></i>
    <i style="width: 70%"></i>
  </div>
</div>`,
    css: `.dh-skeleton {
  display: flex;
  gap: 0.9em;
  width: 18em;
  max-width: 100%;
}
.dh-skeleton > div {
  display: grid;
  flex: 1;
  gap: 0.65em;
  padding-top: 0.3em;
}
.dh-skeleton i {
  display: block;
  height: 0.55em;
  border-radius: 0.3em;
  background: linear-gradient(
      100deg,
      transparent 30%,
      color-mix(in srgb, var(--dh-raised, #fff) 55%, transparent) 50%,
      transparent 70%
    )
    0 0 / 250% 100% var(--dh-well, #ededeb);
  animation: dh-skeleton-shimmer 1.6s ease-in-out infinite;
}
.dh-skeleton .dh-skeleton-circle {
  flex: none;
  width: 2.25em;
  height: 2.25em;
  border-radius: 50%;
}
@keyframes dh-skeleton-shimmer {
  from {
    background-position: 120% 0;
  }
  to {
    background-position: -120% 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-skeleton i {
    animation: none;
  }
}`,
    react: `import "./skeleton.css";

export function Skeleton({ lines = [45, 90, 70] }) {
  return (
    <div className="dh-skeleton" role="status" aria-label="Loading">
      <i className="dh-skeleton-circle" />
      <div>
        {lines.map((width, index) => (
          <i key={index} style={{ width: width + "%" }} />
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'logo-sheet',
    name: 'Logo sheet',
    group: 'Blocks',
    kind: 'block',
    fit: 720,
    description: 'A dark presentation sheet for an app icon: a glowing tile on a dotted grid with construction lines and measurements. Drop your own logo into the middle.',
    hasAccent: true,
    html: `<section class="dh-logosheet">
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
</section>`,
    css: `.dh-logosheet {
  --dh-logosheet-glow: var(--dh-accent, #2563ff);
  --dh-logosheet-size: 256px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  overflow: hidden;
  min-height: 780px;
  padding: 56px 40px 44px;
  background:
    radial-gradient(60% 45% at 50% 62%, color-mix(in srgb, var(--dh-logosheet-glow) 34%, transparent) 0%, transparent 100%),
    radial-gradient(circle, rgb(255 255 255 / 0.16) 1px, transparent 1.5px) 50% 50% / 44px 44px,
    #050608;
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
}
.dh-logosheet-title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
}
.dh-logosheet-stage {
  position: relative;
  width: var(--dh-logosheet-size);
  height: var(--dh-logosheet-size);
  margin: 72px 0 88px;
}
/* Construction lines: the tile's four edges carried across the whole sheet, and
   its thirds marked inside. */
.dh-logosheet-guides,
.dh-logosheet-guides::before,
.dh-logosheet-guides::after {
  position: absolute;
  pointer-events: none;
}
.dh-logosheet-guides {
  inset: 0 -1200px;
  border-block: 1px solid rgb(255 255 255 / 0.2);
}
.dh-logosheet-guides::before {
  content: "";
  inset: -1200px 1200px;
  border-inline: 1px solid rgb(255 255 255 / 0.2);
}
.dh-logosheet-guides::after {
  content: "";
  inset: -1200px calc(1200px + 36%);
  border-inline: 1px solid rgb(255 255 255 / 0.1);
}
.dh-logosheet-tile {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 26%;
  background:
    radial-gradient(120% 70% at 50% 112%, #fff 0%, var(--dh-logosheet-glow) 22%, color-mix(in srgb, var(--dh-logosheet-glow) 45%, #000) 52%, transparent 100%),
    #04060c;
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.16),
    inset 0 1px 0 0 rgb(255 255 255 / 0.55),
    inset 1px 0 0 0 rgb(255 255 255 / 0.2),
    inset -1px 0 0 0 rgb(255 255 255 / 0.2),
    0 0 0 1px rgb(0 0 0 / 0.6),
    0 24px 60px -12px color-mix(in srgb, var(--dh-logosheet-glow) 80%, transparent);
  cursor: pointer;
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-logosheet-tile:active {
  transform: scale(0.98);
}
.dh-logosheet-tile::before {
  content: "";
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.08);
}
.dh-logosheet-tile input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}
.dh-logosheet-tile img {
  position: relative;
  width: 48%;
  height: 48%;
  object-fit: contain;
  filter: drop-shadow(0 2px 6px rgb(0 0 0 / 0.35));
}
.dh-logosheet[data-white] .dh-logosheet-tile img {
  filter: brightness(0) invert(1) drop-shadow(0 2px 6px rgb(0 0 0 / 0.35));
}
.dh-logosheet-tile span {
  position: absolute;
  inset: auto 12% 9%;
  font-size: 11px;
  line-height: 14px;
  text-align: center;
  text-wrap: balance;
  opacity: 0;
  filter: blur(4px);
  transition:
    opacity 150ms cubic-bezier(0.23, 1, 0.32, 1),
    filter 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-logosheet-tile[data-over] span,
.dh-logosheet-tile:focus-within span {
  opacity: 0.9;
  filter: none;
}
@media (hover: hover) {
  .dh-logosheet-tile:hover span {
    opacity: 0.9;
    filter: none;
  }
}
.dh-logosheet-tile[data-over] {
  transform: scale(1.03);
}
.dh-logosheet-tile:focus-within {
  outline: 2px solid #fff;
  outline-offset: 4px;
}
/* A measurement: a line with a dot at each end and its figure in the middle. */
.dh-logosheet-rule {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
}
.dh-logosheet-rule::before,
.dh-logosheet-rule::after {
  content: "";
  flex: 1;
  height: 7px;
  background:
    radial-gradient(circle 3px at 3px 50%, #fff 96%, transparent 100%),
    linear-gradient(rgb(255 255 255 / 0.7), rgb(255 255 255 / 0.7)) center / 100% 1px no-repeat;
}
.dh-logosheet-rule::after {
  transform: scaleX(-1);
}
.dh-logosheet-rule[data-rule="width"] {
  top: calc(100% + 64px);
  left: 0;
  width: 100%;
}
.dh-logosheet-rule[data-rule="height"] {
  top: 50%;
  left: -108px;
  width: var(--dh-logosheet-size);
  transform: translate(-50%, -50%) rotate(-90deg);
}
.dh-logosheet-rule[data-rule="unit"] {
  top: -108px;
  left: 8%;
  width: 28%;
}
.dh-logosheet-rule[data-rule="side"] {
  top: 78%;
  left: calc(100% + 104px);
  width: 28%;
  transform: translate(-50%, -50%) rotate(-90deg);
}
.dh-logosheet-tools {
  position: relative;
  display: flex;
  gap: 8px;
}
.dh-logosheet-tools button {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 13px;
  border: 0;
  border-radius: 7px;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(23 23 23 / 0.08),
    0 1px 2px 0 rgb(0 0 0 / 0.4);
  color: #171717;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-logosheet-tools button:first-child {
  --dh-logosheet-deep: color-mix(in srgb, var(--dh-logosheet-glow) 78%, #000);
  background: linear-gradient(180deg, color-mix(in srgb, var(--dh-logosheet-glow) 84%, #fff) 0%, var(--dh-logosheet-glow) 100%);
  box-shadow:
    inset 0 1px 0 0 rgb(255 255 255 / 0.3),
    0 0 0 1px var(--dh-logosheet-deep),
    0 1px 2px 0 color-mix(in srgb, var(--dh-logosheet-deep) 45%, transparent),
    0 4px 8px -3px color-mix(in srgb, var(--dh-logosheet-deep) 40%, transparent);
  color: #fff;
}
.dh-logosheet-tools button[aria-pressed="true"] {
  background: #e9e9e9;
  box-shadow:
    inset 0 1px 2px 0 rgb(0 0 0 / 0.25),
    0 0 0 1px rgb(23 23 23 / 0.08);
}
.dh-logosheet-tools button:active {
  transform: scale(0.97);
}
.dh-logosheet-tools button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
.dh-logosheet footer {
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  color: rgb(255 255 255 / 0.9);
}
@media (max-width: 640px) {
  .dh-logosheet { --dh-logosheet-size: 180px; min-height: 620px; padding: 40px 20px 32px; }
  .dh-logosheet-rule[data-rule="height"] { left: -56px; }
  .dh-logosheet-rule[data-rule="side"] { left: calc(100% + 52px); }
  .dh-logosheet-rule[data-rule="width"] { top: calc(100% + 56px); }
  .dh-logosheet-rule[data-rule="unit"] { top: -64px; }
  .dh-logosheet footer { flex-direction: column; align-items: center; gap: 4px; font-size: 13px; }
  .dh-logosheet-tools button { height: 44px; padding: 0 16px; font-size: 15px; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-logosheet-tile,
  .dh-logosheet-tile span,
  .dh-logosheet-tools button { transition: none; }
}`,
    js: `document.querySelectorAll(".dh-logosheet").forEach((sheet) => {
  if (sheet.dataset.wired) return;
  sheet.dataset.wired = "true";
  const tile = sheet.querySelector(".dh-logosheet-tile");
  const input = tile.querySelector("input");
  const logo = tile.querySelector("img");
  const white = sheet.querySelector("[data-logosheet-white]");
  let address = "";

  const use = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    if (address) URL.revokeObjectURL(address);
    address = URL.createObjectURL(file);
    logo.src = address;
    logo.alt = file.name.replace(/\\.[^.]+$/, "");
  };

  input.addEventListener("change", () => use(input.files[0]));
  sheet.querySelector("[data-logosheet-pick]").addEventListener("click", () => input.click());
  white.addEventListener("click", () => {
    const on = sheet.toggleAttribute("data-white");
    white.setAttribute("aria-pressed", String(on));
  });

  ["dragenter", "dragover"].forEach((name) =>
    tile.addEventListener(name, (event) => {
      event.preventDefault();
      tile.setAttribute("data-over", "");
    }),
  );
  ["dragleave", "drop"].forEach((name) =>
    tile.addEventListener(name, (event) => {
      event.preventDefault();
      tile.removeAttribute("data-over");
    }),
  );
  tile.addEventListener("drop", (event) => use(event.dataTransfer.files[0]));
});`,
    react: `import { useEffect, useRef, useState } from "react";
import "./logo-sheet.css";

export function LogoSheet({ logo = "/blocks/logosheet-mark.svg", size = 256, title = "Logo design", credit, rights, onLogo }) {
  const input = useRef(null);
  const [shown, setShown] = useState(logo);
  const [white, setWhite] = useState(false);
  const [over, setOver] = useState(false);

  useEffect(() => () => shown.startsWith("blob:") && URL.revokeObjectURL(shown), [shown]);

  function use(file) {
    if (!file || !file.type.startsWith("image/")) return;
    setShown(URL.createObjectURL(file));
    onLogo?.(file);
  }

  return (
    <section className="dh-logosheet" data-white={white ? "" : undefined} style={{ "--dh-logosheet-size": size + "px" }}>
      <p className="dh-logosheet-title">{title}</p>
      <div className="dh-logosheet-stage">
        <i className="dh-logosheet-guides" aria-hidden="true" />
        <span className="dh-logosheet-rule" data-rule="unit">1X</span>
        <span className="dh-logosheet-rule" data-rule="height">h = {size}px</span>
        <span className="dh-logosheet-rule" data-rule="width">w = {size}px</span>
        <span className="dh-logosheet-rule" data-rule="side">1X</span>
        <label
          className="dh-logosheet-tile"
          data-over={over ? "" : undefined}
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setOver(false);
            use(event.dataTransfer.files[0]);
          }}
        >
          <input type="file" accept="image/*" ref={input} onChange={(event) => use(event.target.files[0])} />
          <img src={shown} alt="Your logo" />
          <span>Drop a logo, or click to choose one</span>
        </label>
      </div>
      <div className="dh-logosheet-tools">
        <button type="button" onClick={() => input.current.click()}>
          Upload logo
        </button>
        <button type="button" aria-pressed={white} onClick={() => setWhite(!white)}>
          Make it white
        </button>
      </div>
      <footer>
        <span>{credit}</span>
        <span>{rights}</span>
      </footer>
    </section>
  );
}`,
  },
  {
    slug: 'card-ring',
    name: 'Card ring',
    group: 'Blocks',
    kind: 'block',
    description: 'Cards set on a turning ring. The one in front faces you; its neighbours have gone round the back, mirrored, with their colour wrapping away toward the edges.',
    html: `<section class="dh-ring-frame">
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
</section>`,
    css: `.dh-ring-frame {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 36px;
  overflow: hidden;
  min-height: 680px;
  padding: 48px 20px 36px;
  background: #f1f1f2 url("/blocks/ring-pearl.jpg") center / 210% 210% no-repeat;
  font-family: inherit;
}
.dh-ring {
  position: relative;
  width: 320px;
  height: 420px;
  outline: none;
  /* No preserve-3d here: the cards never overlap in depth, and keeping every slice of the
     bent edges as its own plane in space is very slow to draw in Firefox. */
  perspective: 1600px;
  touch-action: pan-y;
}
.dh-ring-card {
  --dh-ring-a: #2f6bff;
  --dh-ring-b: #7fe3ff;
  --dh-ring-c: #06103a;
  --dh-ring-ink: #9fe6ff;
  position: absolute;
  inset: 0;
  cursor: pointer;
  transition:
    transform 800ms cubic-bezier(0.3, 1, 0.3, 1),
    opacity 400ms cubic-bezier(0.23, 1, 0.32, 1);
  -webkit-tap-highlight-color: transparent;
}
.dh-ring-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 26px 26px 24px;
  border-radius: 14px;
  background:
    radial-gradient(70% 55% at 100% 100%, var(--dh-ring-b) 0%, transparent 100%),
    radial-gradient(80% 60% at 0% 100%, var(--dh-ring-a) 0%, transparent 100%),
    radial-gradient(90% 60% at 80% 45%, var(--dh-ring-a) 0%, transparent 100%),
    var(--dh-ring-c);
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.14),
    inset 0 1px 0 0 rgb(255 255 255 / 0.3),
    0 1px 2px 0 rgb(10 14 40 / 0.3),
    0 14px 18px -12px rgb(10 14 40 / 0.5);
  color: #fff;
  font-size: 15px;
  line-height: 20px;
}
.dh-ring-card[data-tone="violet"] {
  --dh-ring-a: #a24dff;
  --dh-ring-b: #f0b6ff;
  --dh-ring-c: #2a0a5e;
  --dh-ring-ink: #f3d2ff;
}
.dh-ring-card[data-tone="moss"] {
  --dh-ring-a: #17b877;
  --dh-ring-b: #d7ff8a;
  --dh-ring-c: #03301f;
  --dh-ring-ink: #d2ffc4;
}
.dh-ring-card[data-tone="amber"] {
  --dh-ring-a: #ff8a1f;
  --dh-ring-b: #ffe27a;
  --dh-ring-c: #4a1503;
  --dh-ring-ink: #ffe9b8;
}
.dh-ring-card[data-tone="rose"] {
  --dh-ring-a: #ff3b6b;
  --dh-ring-b: #ff9a5a;
  --dh-ring-c: #4a0624;
  --dh-ring-ink: #ffd3d8;
}
/* Where a card sits on the ring. The side cards have gone round the back, so
   they are seen from behind and read mirrored. */
.dh-ring-card[data-at="front"] {
  z-index: 1;
  cursor: default;
}
.dh-ring-card[data-at="left"] {
  transform: translateX(-104%) rotateY(-180deg) scale(0.8);
}
.dh-ring-card[data-at="right"] {
  transform: translateX(104%) rotateY(180deg) scale(0.8);
}
.dh-ring-card[data-at="far-left"] {
  transform: translateX(-190%) rotateY(-180deg) scale(0.8);
  opacity: 0;
  pointer-events: none;
}
.dh-ring-card[data-at="far-right"] {
  transform: translateX(190%) rotateY(180deg) scale(0.8);
  opacity: 0;
  pointer-events: none;
}
/* The bend. The script cuts the outer part of a side card into thin strips, each
   a copy of the card stretched a little more than the last, taller and softer,
   so the card smears away toward the edge of the scene. The card itself is
   trimmed where the strips take over. */
.dh-ring-card[data-bend] > .dh-ring-face {
  box-shadow: none;
}
.dh-ring-card[data-bend="end"] > .dh-ring-face {
  clip-path: inset(0 calc(50% - 4px) 0 0);
}
.dh-ring-card[data-bend="start"] > .dh-ring-face {
  clip-path: inset(0 0 0 calc(50% - 4px));
}
.dh-ring-wing {
  position: absolute;
  pointer-events: none;
  animation: dh-ring-bend 500ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-ring-wing[data-side="start"] {
  left: auto !important;
  right: 50%;
  transform: scaleX(-1);
}
.dh-ring-wing > i,
.dh-ring-wing > div {
  position: absolute;
  inset: 0;
}
.dh-ring-wing > i {
  background: linear-gradient(180deg, #a8f1ff 0%, var(--dh-ring-b) 30%, var(--dh-ring-a) 70%, #a8f1ff 100%);
}
.dh-ring-wing > div {
  filter: blur(0.8px);
}
.dh-ring-wing .dh-ring-face {
  border-radius: 0;
  box-shadow: none;
  transform-origin: 0 50%;
}
@keyframes dh-ring-bend {
  from { opacity: 0; }
}
.dh-ring-card h3 {
  margin: 0;
  font-size: 17px;
  font-weight: inherit;
  line-height: 22px;
  letter-spacing: -0.01em;
}
.dh-ring-figure strong {
  display: flex;
  justify-content: center;
  color: var(--dh-ring-ink);
  font-size: 104px;
  font-weight: inherit;
  line-height: 104px;
  letter-spacing: -0.05em;
}
.dh-ring-figure sup {
  margin: 10px 0 0 4px;
  font-size: 34px;
  line-height: 34px;
  letter-spacing: 0;
}
.dh-ring-meter {
  position: relative;
  height: 2px;
  margin-top: 14px;
  border-radius: 2px;
  background: linear-gradient(90deg, rgb(255 255 255 / 0.25), var(--dh-ring-ink));
}
.dh-ring-meter i {
  position: absolute;
  left: var(--dh-ring-value, 50%);
  top: 50%;
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(10 14 40 / 0.12),
    0 1px 2px 0 rgb(10 14 40 / 0.4),
    0 0 12px 2px rgb(255 255 255 / 0.55);
}
.dh-ring-figure p {
  display: flex;
  justify-content: space-between;
  margin: 12px 0 0;
  color: rgb(255 255 255 / 0.8);
  font-size: 12px;
  line-height: 16px;
}
.dh-ring-card footer {
  font-size: 17px;
  line-height: 22px;
  letter-spacing: -0.01em;
}
.dh-ring:focus-visible .dh-ring-card[data-at="front"] > .dh-ring-face {
  outline: 2px solid #1c1c1c;
  outline-offset: 4px;
}
.dh-ring-steps {
  display: flex;
  gap: 8px;
}
.dh-ring-steps button {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(23 23 23 / 0.08),
    0 1px 2px 0 rgb(23 23 23 / 0.12);
  color: #1c1c1c;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-ring-steps button:active {
  transform: scale(0.92);
}
.dh-ring-steps button:focus-visible {
  outline: 2px solid #1c1c1c;
  outline-offset: 2px;
}
.dh-ring-steps svg {
  width: 16px;
  height: 16px;
}
@media (max-width: 640px) {
  .dh-ring-frame { min-height: 520px; }
  .dh-ring { width: 248px; height: 330px; perspective: 800px; }
  .dh-ring-face { padding: 20px; font-size: 14px; }
  .dh-ring-card h3,
  .dh-ring-card footer { font-size: 15px; line-height: 20px; }
  .dh-ring-figure strong { font-size: 76px; line-height: 76px; }
  .dh-ring-figure sup { font-size: 24px; line-height: 24px; }
}
@media (pointer: coarse) {
  .dh-ring-steps button { width: 44px; height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-ring-card { transition: opacity 200ms linear; }
  .dh-ring-wing { animation: none; }
}`,
    js: `document.querySelectorAll(".dh-ring").forEach((ring) => {
  if (ring.dataset.wired) return;
  ring.dataset.wired = "true";
  const cards = [...ring.querySelectorAll(".dh-ring-card")];
  const places = { "0": "front", "1": "right", "-1": "left" };
  let front = Math.max(0, cards.findIndex((card) => card.dataset.at === "front"));

  const strips = 36;
  const kept = 0.5;
  const reach = 0.72;

  const bend = (card, side) => {
    if ((card.dataset.bend || "") === side) return;
    card.querySelectorAll(".dh-ring-wing").forEach((wing) => wing.remove());
    if (!side) return card.removeAttribute("data-bend");
    card.dataset.bend = side;
    const face = card.querySelector(".dh-ring-face");
    const wide = card.offsetWidth;
    const tall = card.offsetHeight;
    const start = Math.round(wide * kept);
    const taken = wide - start;
    const out = taken + Math.round(wide * reach);
    const power = out / taken;
    const most = 1.75;
    const source = (x) => start + taken * (1 - Math.pow(1 - x / out, power));
    const growth = (x) => 1 + (most - 1) * Math.pow(Math.max(0, (x - taken) / (out - taken)), 1.5);

    const wing = document.createElement("div");
    wing.className = "dh-ring-wing";
    wing.dataset.side = side;
    wing.setAttribute("aria-hidden", "true");
    wing.style.left = start + "px";
    wing.style.width = out + "px";
    wing.style.top = -(most - 1) * tall / 2 + "px";
    wing.style.height = tall * most + "px";
    const rim = document.createElement("i");
    const body = document.createElement("div");
    const edge = (inset) => {
      const top = [];
      const bottom = [];
      for (let step = 0; step <= 24; step++) {
        const x = step / 24 * out;
        const half = growth(x) / most * 50 - inset * Math.max(0, (x - taken) / (out - taken));
        top.push((x / out * 100).toFixed(2) + "% " + (50 - half).toFixed(2) + "%");
        bottom.unshift((x / out * 100).toFixed(2) + "% " + (50 + half).toFixed(2) + "%");
      }
      return "polygon(" + top.concat(bottom).join(", ") + ")";
    };
    rim.style.clipPath = edge(0);
    body.style.clipPath = edge(1.2);

    for (let index = 0; index < strips * 2 + 1; index++) {
      const under = index > strips;
      const place = under ? index - strips - 1 : index - 0.5;
      const left = Math.max(0, Math.round(place / strips * out));
      const right = Math.min(out, Math.round((place + 1) / strips * out));
      const begin = source(left);
      const stretch = (right - left) / (source(right) - begin);
      const grow = growth((left + right) / 2);
      const until = source(right) + 2 / stretch;
      const copy = face.cloneNode(true);
      copy.style.inset = "auto";
      copy.style.left = left + "px";
      copy.style.top = (most - 1) * tall / 2 + "px";
      copy.style.width = wide + "px";
      copy.style.height = tall + "px";
      copy.style.transform =
        "translateX(" + -begin * stretch + "px) scale(" + stretch + ", " + grow + ")" +
        (side === "start" ? " translateX(" + wide + "px) scaleX(-1)" : "");
      copy.style.clipPath =
        side === "start"
          ? "inset(0 " + begin + "px 0 " + Math.max(0, wide - until) + "px)"
          : "inset(0 " + Math.max(0, wide - until) + "px 0 " + begin + "px)";
      const past = (grow - 1) / (most - 1);
      if (past > 0.01) copy.style.filter = "blur(" + (past * 7).toFixed(1) + "px)";
      if (under) body.append(copy);
      else body.prepend(copy);
    }
    wing.append(rim, body);
    card.append(wing);
  };

  const show = () => {
    cards.forEach((card, index) => {
      let away = (index - front + cards.length) % cards.length;
      if (away > cards.length / 2) away -= cards.length;
      card.dataset.at = places[away] || (away > 0 ? "far-right" : "far-left");
      card.setAttribute("aria-hidden", String(away !== 0));
      bend(card, away === -1 ? "end" : away === 1 ? "start" : "");
    });
  };
  const turn = (by) => {
    front = (front + by + cards.length) % cards.length;
    show();
  };

  cards.forEach((card) =>
    card.addEventListener("click", () => {
      if (card.dataset.at === "left") turn(-1);
      if (card.dataset.at === "right") turn(1);
    }),
  );
  ring.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") turn(-1);
    if (event.key === "ArrowRight") turn(1);
  });

  let from = null;
  ring.addEventListener("pointerdown", (event) => (from = event.clientX));
  ring.addEventListener("pointerup", (event) => {
    if (from === null) return;
    const moved = event.clientX - from;
    from = null;
    if (Math.abs(moved) > 40) turn(moved < 0 ? 1 : -1);
  });
  ring.addEventListener("pointercancel", () => (from = null));

  const steps = ring.parentElement.querySelectorAll("[data-ring-step]");
  steps.forEach((step) => step.addEventListener("click", () => turn(Number(step.dataset.ringStep))));
  show();
  new ResizeObserver(() => {
    cards.forEach((card) => bend(card, ""));
    show();
  }).observe(ring);
});`,
    react: `import { useLayoutEffect, useRef, useState } from "react";
import "./card-ring.css";

const places = { 0: "front", 1: "right", [-1]: "left" };
const strips = 36;
const kept = 0.5;
const reach = 0.72;

const bend = (card, side) => {
  if ((card.dataset.bend || "") === side) return;
  card.querySelectorAll(".dh-ring-wing").forEach((wing) => wing.remove());
  if (!side) return card.removeAttribute("data-bend");
  card.dataset.bend = side;
  const face = card.querySelector(".dh-ring-face");
  const wide = card.offsetWidth;
  const tall = card.offsetHeight;
  const start = Math.round(wide * kept);
  const taken = wide - start;
  const out = taken + Math.round(wide * reach);
  const power = out / taken;
  const most = 1.75;
  const source = (x) => start + taken * (1 - Math.pow(1 - x / out, power));
  const growth = (x) => 1 + (most - 1) * Math.pow(Math.max(0, (x - taken) / (out - taken)), 1.5);

  const wing = document.createElement("div");
  wing.className = "dh-ring-wing";
  wing.dataset.side = side;
  wing.setAttribute("aria-hidden", "true");
  wing.style.left = start + "px";
  wing.style.width = out + "px";
  wing.style.top = -(most - 1) * tall / 2 + "px";
  wing.style.height = tall * most + "px";
  const rim = document.createElement("i");
  const body = document.createElement("div");
  const edge = (inset) => {
    const top = [];
    const bottom = [];
    for (let step = 0; step <= 24; step++) {
      const x = step / 24 * out;
      const half = growth(x) / most * 50 - inset * Math.max(0, (x - taken) / (out - taken));
      top.push((x / out * 100).toFixed(2) + "% " + (50 - half).toFixed(2) + "%");
      bottom.unshift((x / out * 100).toFixed(2) + "% " + (50 + half).toFixed(2) + "%");
    }
    return "polygon(" + top.concat(bottom).join(", ") + ")";
  };
  rim.style.clipPath = edge(0);
  body.style.clipPath = edge(1.2);

  for (let index = 0; index < strips * 2 + 1; index++) {
    const under = index > strips;
    const place = under ? index - strips - 1 : index - 0.5;
    const left = Math.max(0, Math.round(place / strips * out));
    const right = Math.min(out, Math.round((place + 1) / strips * out));
    const begin = source(left);
    const stretch = (right - left) / (source(right) - begin);
    const grow = growth((left + right) / 2);
    const until = source(right) + 2 / stretch;
    const copy = face.cloneNode(true);
    copy.style.inset = "auto";
    copy.style.left = left + "px";
    copy.style.top = (most - 1) * tall / 2 + "px";
    copy.style.width = wide + "px";
    copy.style.height = tall + "px";
    copy.style.transform =
      "translateX(" + -begin * stretch + "px) scale(" + stretch + ", " + grow + ")" +
      (side === "start" ? " translateX(" + wide + "px) scaleX(-1)" : "");
    copy.style.clipPath =
      side === "start"
        ? "inset(0 " + begin + "px 0 " + Math.max(0, wide - until) + "px)"
        : "inset(0 " + Math.max(0, wide - until) + "px 0 " + begin + "px)";
    const past = (grow - 1) / (most - 1);
    if (past > 0.01) copy.style.filter = "blur(" + (past * 7).toFixed(1) + "px)";
    if (under) body.append(copy);
    else body.prepend(copy);
  }
  wing.append(rim, body);
  card.append(wing);
};

export function CardRing({ cards, label = "Cards" }) {
  const [front, setFront] = useState(0);
  const from = useRef(null);
  const ring = useRef(null);
  const turn = (by) => setFront((now) => (now + by + cards.length) % cards.length);

  useLayoutEffect(() => {
    const fit = () =>
      ring.current.querySelectorAll(".dh-ring-card").forEach((card) => {
        bend(card, "");
        bend(card, card.dataset.at === "left" ? "end" : card.dataset.at === "right" ? "start" : "");
      });
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(ring.current);
    return () => watcher.disconnect();
  }, [front, cards]);

  return (
    <section className="dh-ring-frame">
      <div
        className="dh-ring"
        ref={ring}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") turn(-1);
          if (event.key === "ArrowRight") turn(1);
        }}
        onPointerDown={(event) => (from.current = event.clientX)}
        onPointerUp={(event) => {
          if (from.current === null) return;
          const moved = event.clientX - from.current;
          from.current = null;
          if (Math.abs(moved) > 40) turn(moved < 0 ? 1 : -1);
        }}
      >
        {cards.map((card, index) => {
          let away = (index - front + cards.length) % cards.length;
          if (away > cards.length / 2) away -= cards.length;
          const at = places[away] || (away > 0 ? "far-right" : "far-left");
          return (
            <article
              className="dh-ring-card"
              key={card.title}
              data-tone={card.tone}
              data-at={at}
              aria-hidden={away !== 0}
              style={{ "--dh-ring-value": card.at + "%" }}
              onClick={() => (at === "left" ? turn(-1) : at === "right" ? turn(1) : null)}
            >
              <div className="dh-ring-face">
                <h3>{card.title}</h3>
                <div className="dh-ring-figure">
                  <strong>
                    {card.value}
                    {card.unit && <sup>{card.unit}</sup>}
                  </strong>
                  <div className="dh-ring-meter">
                    <i />
                  </div>
                  <p>
                    <span>{card.low}</span>
                    <span>{card.high}</span>
                  </p>
                </div>
                <footer>{card.foot}</footer>
              </div>
            </article>
          );
        })}
      </div>
      <div className="dh-ring-steps">
        <button type="button" aria-label="Previous card" onClick={() => turn(-1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" aria-label="Next card" onClick={() => turn(1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6.5 3.5 11 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'dock',
    name: 'Dock',
    group: 'Controls',
    kind: 'block',
    fit: 720,
    description: 'A frosted glass dock of app icons, shown over a wash of blue light. Icons swell as the pointer passes, hop when opened and show their name above.',
    html: `<section class="dh-dock-frame">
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
</section>`,
    css: `.dh-dock-frame {
  display: grid;
  place-items: center;
  min-height: 360px;
  padding: 40px 20px;
  background: #0b2fb8 url("/blocks/dock-light.jpg") center / cover no-repeat;
}
.dh-dock {
  --dh-dock-size: 44px;
  display: flex;
  align-items: flex-end;
  height: calc(var(--dh-dock-size) + 16px);
  padding: 0 5px 8px;
  border-radius: 18px;
  background: linear-gradient(180deg, rgb(255 255 255 / 0.34) 0%, rgb(255 255 255 / 0.16) 100%);
  box-shadow:
    inset 0 1px 0 0 rgb(255 255 255 / 0.55),
    inset 0 0 0 1px rgb(255 255 255 / 0.22),
    inset 0 -1px 0 0 rgb(5 20 90 / 0.12),
    0 0 0 1px rgb(5 20 90 / 0.14),
    0 1px 2px 0 rgb(5 20 90 / 0.3),
    0 6px 10px -5px rgb(5 20 90 / 0.45);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  backdrop-filter: blur(24px) saturate(160%);
  font-family: inherit;
}
.dh-dock a {
  position: relative;
  flex: none;
  width: calc(var(--dh-dock-size) * var(--dh-dock-scale, 1));
  height: calc(var(--dh-dock-size) * var(--dh-dock-scale, 1));
  margin: 0 2.5px;
  border-radius: 24%;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    width 180ms cubic-bezier(0.23, 1, 0.32, 1),
    height 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-dock[data-near] a {
  transition-duration: 90ms;
}
.dh-dock img {
  display: block;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 0.5px rgb(5 20 90 / 0.5)) drop-shadow(0 1px 1px rgb(5 20 90 / 0.35)) drop-shadow(0 3px 3px rgb(5 20 90 / 0.18));
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-dock a:active img {
  transform: scale(0.92);
}
.dh-dock a:focus-visible {
  box-shadow: 0 0 0 2px #fff;
}
.dh-dock a[data-running]::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: 3px;
  height: 3px;
  margin-left: -1.5px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.9);
}
.dh-dock a[data-opening] img {
  animation: dh-dock-hop 520ms cubic-bezier(0.3, 0, 0.3, 1);
}
.dh-dock span {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 8px);
  padding: 2px 8px;
  border-radius: 7px;
  background: rgb(12 18 40 / 0.78);
  box-shadow:
    inset 0 1px 0 0 rgb(255 255 255 / 0.12),
    0 1px 2px 0 rgb(5 20 90 / 0.35);
  color: #fff;
  font-size: 11px;
  line-height: 16px;
  white-space: nowrap;
  opacity: 0;
  filter: blur(4px);
  transform: translate(-50%, 4px);
  pointer-events: none;
  transition:
    opacity 150ms cubic-bezier(0.23, 1, 0.32, 1),
    filter 150ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.dh-dock a:focus-visible span {
  opacity: 1;
  filter: none;
  transform: translate(-50%, 0);
}
@media (hover: hover) {
  .dh-dock a:hover span {
    opacity: 1;
    filter: none;
    transform: translate(-50%, 0);
  }
}
@keyframes dh-dock-hop {
  0%, 100% { transform: translateY(0); }
  40% { transform: translateY(-22%); }
  70% { transform: translateY(0); }
  85% { transform: translateY(-6%); }
}
@media (max-width: 420px) {
  .dh-dock { --dh-dock-size: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-dock a,
  .dh-dock img,
  .dh-dock span { transition: none; }
  .dh-dock a[data-opening] img { animation: none; }
}`,
    js: `document.querySelectorAll(".dh-dock").forEach((dock) => {
  if (dock.dataset.wired) return;
  dock.dataset.wired = "true";
  const apps = [...dock.querySelectorAll("a")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reach = 100;
  const growth = 0.4;
  let centres = [];
  let width = 0;

  const measure = () => {
    centres = apps.map((app) => app.offsetLeft + app.offsetWidth / 2);
    width = dock.offsetWidth;
  };
  const rest = () => {
    dock.removeAttribute("data-near");
    apps.forEach((app) => app.style.removeProperty("--dh-dock-scale"));
  };
  const swell = (x) => {
    apps.forEach((app, index) => {
      const away = Math.min(Math.abs(x - centres[index]) / reach, 1);
      const scale = 1 + growth * (Math.cos(away * Math.PI) + 1) / 2;
      app.style.setProperty("--dh-dock-scale", scale.toFixed(3));
    });
  };

  if (!calm) {
    dock.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      if (!dock.hasAttribute("data-near")) measure();
      const box = dock.getBoundingClientRect();
      dock.setAttribute("data-near", "");
      swell((event.clientX - box.left) / box.width * width);
    });
    dock.addEventListener("pointerleave", rest);
  }

  apps.forEach((app) =>
    app.addEventListener("click", (event) => {
      if (app.getAttribute("href") === "#") event.preventDefault();
      app.setAttribute("data-running", "");
      app.removeAttribute("data-opening");
      void app.offsetWidth;
      app.setAttribute("data-opening", "");
    }),
  );
  dock.addEventListener("animationend", (event) => event.target.parentElement.removeAttribute("data-opening"));
});`,
    react: `import { useRef, useState } from "react";
import "./dock.css";

const reach = 100;
const growth = 0.4;

export function Dock({ apps, label = "Apps", onOpen }) {
  const dock = useRef(null);
  const centres = useRef([]);
  const width = useRef(0);
  const [scales, setScales] = useState(null);
  const [opening, setOpening] = useState(null);

  function measure() {
    centres.current = [...dock.current.children].map((app) => app.offsetLeft + app.offsetWidth / 2);
    width.current = dock.current.offsetWidth;
  }

  function move(event) {
    if (event.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!scales) measure();
    const box = dock.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * width.current;
    setScales(
      centres.current.map((centre) => {
        const away = Math.min(Math.abs(x - centre) / reach, 1);
        return 1 + growth * (Math.cos(away * Math.PI) + 1) / 2;
      }),
    );
  }

  return (
    <nav
      className="dh-dock"
      aria-label={label}
      ref={dock}
      data-near={scales ? "" : undefined}
      onPointerMove={move}
      onPointerLeave={() => setScales(null)}
    >
      {apps.map((app, index) => (
        <a
          key={app.name}
          href={app.href ?? "#"}
          data-running={app.running ? "" : undefined}
          data-opening={opening === app.name ? "" : undefined}
          style={scales ? { "--dh-dock-scale": scales[index].toFixed(3) } : undefined}
          onClick={(event) => {
            if (!app.href) event.preventDefault();
            setOpening(app.name);
            onOpen?.(app);
          }}
          onAnimationEnd={() => setOpening(null)}
        >
          <img src={app.icon} alt={app.name} width="44" height="44" />
          <span aria-hidden="true">{app.name}</span>
        </a>
      ))}
    </nav>
  );
}`,
  },
  {
    slug: 'app-hub',
    name: 'App hub',
    group: 'Blocks',
    kind: 'block',
    description: 'Your product in the middle, lit from behind, wired to six apps on dark tiles around it. The wires draw themselves in and a light keeps running down each one.',
    credit: { label: 'Marks from Simple Icons', href: 'https://simpleicons.org' },
    hasAccent: true,
    html: `<section class="dh-hub">
  <div class="dh-hub-map">
    <svg class="dh-hub-wires" aria-hidden="true"></svg>
    <div class="dh-hub-core">
      <span class="dh-hub-logo"><img src="/blocks/dock-designs.svg" alt="" width="120" height="120" /></span>
      <strong>designs.here</strong>
    </div>
    <ul class="dh-hub-apps">
      <li><span class="dh-hub-tile" role="img" aria-label="Claude"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg></span><p>Ask an agent</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="Figma"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg></span><p>Open in Figma</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="Zed"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.25 1.5a.75.75 0 0 0-.75.75v16.5H0V2.25A2.25 2.25 0 0 1 2.25 0h20.095c1.002 0 1.504 1.212.795 1.92L10.764 14.298h3.486V12.75h1.5v1.922a1.125 1.125 0 0 1-1.125 1.125H9.264l-2.578 2.578h11.689V9h1.5v9.375a1.5 1.5 0 0 1-1.5 1.5H5.185L2.562 22.5H21.75a.75.75 0 0 0 .75-.75V5.25H24v16.5A2.25 2.25 0 0 1 21.75 24H1.655C.653 24 .151 22.788.86 22.08L13.19 9.75H9.75v1.5h-1.5V9.375A1.125 1.125 0 0 1 9.375 8.25h5.314l2.625-2.625H5.625V15h-1.5V5.625a1.5 1.5 0 0 1 1.5-1.5h13.19L21.438 1.5z"/></svg></span><p>Paste into code</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></span><p>Push to a repo</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="Chrome"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z"/></svg></span><p>Preview it live</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="Discord"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg></span><p>Share with the team</p></li>
    </ul>
  </div>
</section>`,
    css: `.dh-hub {
  --dh-hub-glow: var(--dh-accent, #2563ff);
  --dh-hub-ease: cubic-bezier(0.23, 1, 0.32, 1);
  container-type: inline-size;
  background: linear-gradient(rgb(5 5 8 / 0.9), rgb(5 5 8 / 0.9)), #050508 url("/blocks/hub-night.jpg") top center / cover no-repeat;
  color: #fff;
  font-family: inherit;
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.dh-hub :where(ul, p) {
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Everything is sized from one tile, and the tile from the block's width, so the whole
   map scales as one piece. Tiles sit one tile apart, across and down. */
.dh-hub-map {
  --dh-hub-size: clamp(56px, 14.3cqw, 172px);
  position: relative;
  display: grid;
  justify-items: center;
  gap: var(--dh-hub-size);
  width: calc(var(--dh-hub-size) * 5);
  margin: 0 auto;
  padding: calc(var(--dh-hub-size) * 0.72) 0 calc(var(--dh-hub-size) * 0.84);
  font-size: calc(var(--dh-hub-size) * 0.128);
  font-weight: 500;
}
.dh-hub-wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
/* A wire draws itself in, then a short light keeps travelling along it. */
.dh-hub-wire {
  fill: none;
  stroke: color-mix(in srgb, var(--dh-hub-glow) 22%, #26283a);
  stroke-width: max(1.5px, calc(var(--dh-hub-size) * 0.014));
  stroke-dasharray: 1;
  animation: dh-hub-draw 1.6s var(--dh-hub-ease) backwards;
  transition: stroke 200ms var(--dh-hub-ease);
}
.dh-hub-wire[data-on] {
  stroke: color-mix(in srgb, var(--dh-hub-glow) 45%, #8f95c4);
}
.dh-hub-spark {
  fill: none;
  stroke: color-mix(in srgb, var(--dh-hub-glow) 40%, #fff);
  stroke-width: max(1.5px, calc(var(--dh-hub-size) * 0.014));
  stroke-linecap: round;
  stroke-dasharray: 0.07 1;
  opacity: 0.9;
  filter: drop-shadow(0 0 5px var(--dh-hub-glow));
  animation: dh-hub-run 4.2s linear infinite backwards;
}
@keyframes dh-hub-draw {
  from {
    stroke-dashoffset: 1;
  }
}
@keyframes dh-hub-run {
  from {
    stroke-dashoffset: 0.07;
  }
  to {
    stroke-dashoffset: -1;
  }
}

/* The centre: your product, lit from behind, with a few specks of light around it. */
.dh-hub-core {
  position: relative;
  display: grid;
  justify-items: center;
}
.dh-hub-core strong {
  position: absolute;
  top: calc(100% + var(--dh-hub-size) * 0.3);
  color: color-mix(in srgb, var(--dh-hub-glow) 22%, #fff3d6);
  font-weight: inherit;
  white-space: nowrap;
}
.dh-hub-core::before {
  position: absolute;
  inset: calc(var(--dh-hub-size) * -1.1);
  background: radial-gradient(rgb(255 255 255 / 0.5) 1px, transparent 1.5px) 0 0 / calc(var(--dh-hub-size) * 0.09) calc(var(--dh-hub-size) * 0.09);
  -webkit-mask-image: radial-gradient(closest-side, #000 20%, transparent 78%);
  mask-image: radial-gradient(closest-side, #000 20%, transparent 78%);
  opacity: 0.22;
  content: "";
}
.dh-hub-logo {
  position: relative;
  display: block;
  width: var(--dh-hub-size);
  height: var(--dh-hub-size);
  border-radius: 25%;
}
.dh-hub-logo::before {
  position: absolute;
  inset: -62%;
  z-index: -1;
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--dh-hub-glow) 58%, transparent), color-mix(in srgb, var(--dh-hub-glow) 16%, transparent) 55%, transparent);
  content: "";
  animation: dh-hub-breathe 5s ease-in-out infinite;
}
.dh-hub-logo img {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}
.dh-hub-logo::after {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 calc(var(--dh-hub-size) * 0.014) rgb(255 255 255 / 0.36), 0 calc(var(--dh-hub-size) * 0.06) calc(var(--dh-hub-size) * 0.2) color-mix(in srgb, var(--dh-hub-glow) 50%, transparent);
  content: "";
}
@keyframes dh-hub-breathe {
  50% {
    opacity: 0.7;
    transform: scale(0.95);
  }
}

/* The apps around it: one white mark on a dark tile each. */
.dh-hub-apps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, var(--dh-hub-size));
  gap: var(--dh-hub-size);
}
.dh-hub-apps li {
  position: relative;
}
.dh-hub-apps p {
  position: absolute;
  top: calc(100% + var(--dh-hub-size) * 0.26);
  left: 50%;
  white-space: nowrap;
  transform: translateX(-50%);
}
.dh-hub-tile {
  display: grid;
  place-items: center;
  width: var(--dh-hub-size);
  height: var(--dh-hub-size);
  border-radius: 27%;
  background: #131518;
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.055),
    0 0 0 1px rgb(0 0 0 / 0.8),
    0 calc(var(--dh-hub-size) * 0.06) calc(var(--dh-hub-size) * 0.16) rgb(0 0 0 / 0.6);
  transition: transform 300ms var(--dh-hub-ease), background-color 300ms var(--dh-hub-ease);
}
.dh-hub-tile svg {
  width: 46%;
  height: 46%;
  filter: drop-shadow(0 1px 0 rgb(0 0 0 / 0.4));
  transition: transform 300ms var(--dh-hub-ease);
}
@media (hover: hover) {
  .dh-hub-apps li:hover .dh-hub-tile {
    background: #181b1f;
    transform: translateY(calc(var(--dh-hub-size) * -0.02));
  }
  .dh-hub-apps li:hover svg {
    transform: scale(1.06);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-hub-wire,
  .dh-hub-logo::before {
    animation: none;
  }
  .dh-hub-spark {
    display: none;
  }
  .dh-hub-tile,
  .dh-hub-tile svg {
    transition: none;
  }
}`,
    js: `document.querySelectorAll(".dh-hub-map").forEach((map) => {
  if (map.dataset.ready) return;
  map.dataset.ready = "true";
  const svg = map.querySelector(".dh-hub-wires");
  const apps = [...map.querySelectorAll(".dh-hub-apps li")];

  function wires(map) {
    const box = (node) => {
      let x = 0;
      let y = 0;
      for (let at = node; at && at !== map; at = at.offsetParent) {
        x += at.offsetLeft;
        y += at.offsetTop;
      }
      return { x, y };
    };
    const hub = map.querySelector(".dh-hub-logo");
    const s = hub.offsetWidth;
    const mid = box(hub).x + s / 2;
    const top = box(hub).y + s / 2;
    const n = (value) => value.toFixed(1);
    const path = (a, b, c, d) => "M" + n(a[0]) + " " + n(a[1]) + "C" + n(b[0]) + " " + n(b[1]) + " " + n(c[0]) + " " + n(c[1]) + " " + n(d[0]) + " " + n(d[1]);
    return [...map.querySelectorAll(".dh-hub-tile")].map((tile, i) => {
      const column = i % 3;
      const side = column === 0 ? -1 : 1;
      const x = box(tile).x + s / 2;
      const y = box(tile).y + s * 0.03;
      /* The outer two of the first row: one wide sweep out from the hub's shoulder. */
      if (i < 3 && column !== 1) {
        const from = [mid + side * s * 0.48, top - s * 0.22];
        return path(from, [mid + side * s * 1.25, top + s * 0.12], [x - side * s * 0.02, y - s * 0.95], [x - side * s * 0.08, y]);
      }
      /* The middle of the first row: a loop out to the left and back. */
      if (i < 3) {
        const from = [mid - s * 0.47, top - s * 0.05];
        return path(from, [mid - s * 1.02, top + s * 0.62], [mid - s * 0.86, top + s * 1.22], [x - s * 0.38, y]);
      }
      /* The outer two of the second row: almost straight, down through the gaps between columns. */
      if (column !== 1) {
        const from = [mid + side * s * 0.46, top + s * 0.4];
        const to = [x - side * s * 0.42, y + s * 0.03];
        const drop = to[1] - from[1];
        return path(from, [from[0] + side * s * 0.1, from[1] + drop * 0.34], [to[0] - side * s * 0.14, to[1] - drop * 0.3], to);
      }
      /* The middle of the second row: a big arc round the right of the tile above it. */
      const from = [mid + s * 0.49, top + s * 0.06];
      const to = [x + s * 0.5, y + s * 0.1];
      return path(from, [mid + s * 1.55, top + s * 1.25], [mid + s * 1.6, to[1] - s * 0.95], to);
    });
  }

  /* The wires are drawn from where the tiles really are, and again whenever the block is resized. */
  const draw = () => {
    const first = !svg.childElementCount;
    const list = wires(map);
    if (first) {
      svg.innerHTML = list
        .map((d, i) => '<path class="dh-hub-wire" pathLength="1"/><path class="dh-hub-spark" pathLength="1" style="animation-delay:' + (1.2 + i * 0.55) + 's"/>')
        .join("");
    }
    list.forEach((d, i) => {
      svg.children[i * 2].setAttribute("d", d);
      svg.children[i * 2 + 1].setAttribute("d", d);
    });
  };
  draw();
  new ResizeObserver(draw).observe(map);

  apps.forEach((app, i) => {
    app.addEventListener("pointerenter", () => svg.children[i * 2].setAttribute("data-on", ""));
    app.addEventListener("pointerleave", () => svg.children[i * 2].removeAttribute("data-on"));
  });
});`,
    react: `import { useLayoutEffect, useRef, useState } from "react";
import "./app-hub.css";

/* The marks are from Simple Icons. Any svg that takes the text colour works. */
const defaults = [
  { name: "Claude", label: "Ask an agent", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg> },
  { name: "Figma", label: "Open in Figma", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg> },
  { name: "Zed", label: "Paste into code", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.25 1.5a.75.75 0 0 0-.75.75v16.5H0V2.25A2.25 2.25 0 0 1 2.25 0h20.095c1.002 0 1.504 1.212.795 1.92L10.764 14.298h3.486V12.75h1.5v1.922a1.125 1.125 0 0 1-1.125 1.125H9.264l-2.578 2.578h11.689V9h1.5v9.375a1.5 1.5 0 0 1-1.5 1.5H5.185L2.562 22.5H21.75a.75.75 0 0 0 .75-.75V5.25H24v16.5A2.25 2.25 0 0 1 21.75 24H1.655C.653 24 .151 22.788.86 22.08L13.19 9.75H9.75v1.5h-1.5V9.375A1.125 1.125 0 0 1 9.375 8.25h5.314l2.625-2.625H5.625V15h-1.5V5.625a1.5 1.5 0 0 1 1.5-1.5h13.19L21.438 1.5z"/></svg> },
  { name: "GitHub", label: "Push to a repo", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg> },
  { name: "Chrome", label: "Preview it live", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z"/></svg> },
  { name: "Discord", label: "Share with the team", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg> },
];

/* Works out the wires from where the tiles really are. */
function wires(map) {
  const box = (node) => {
    let x = 0;
    let y = 0;
    for (let at = node; at && at !== map; at = at.offsetParent) {
      x += at.offsetLeft;
      y += at.offsetTop;
    }
    return { x, y };
  };
  const hub = map.querySelector(".dh-hub-logo");
  const s = hub.offsetWidth;
  const mid = box(hub).x + s / 2;
  const top = box(hub).y + s / 2;
  const n = (value) => value.toFixed(1);
  const path = (a, b, c, d) => "M" + n(a[0]) + " " + n(a[1]) + "C" + n(b[0]) + " " + n(b[1]) + " " + n(c[0]) + " " + n(c[1]) + " " + n(d[0]) + " " + n(d[1]);
  return [...map.querySelectorAll(".dh-hub-tile")].map((tile, i) => {
    const column = i % 3;
    const side = column === 0 ? -1 : 1;
    const x = box(tile).x + s / 2;
    const y = box(tile).y + s * 0.03;
    /* The outer two of the first row: one wide sweep out from the hub's shoulder. */
    if (i < 3 && column !== 1) {
      const from = [mid + side * s * 0.48, top - s * 0.22];
      return path(from, [mid + side * s * 1.25, top + s * 0.12], [x - side * s * 0.02, y - s * 0.95], [x - side * s * 0.08, y]);
    }
    /* The middle of the first row: a loop out to the left and back. */
    if (i < 3) {
      const from = [mid - s * 0.47, top - s * 0.05];
      return path(from, [mid - s * 1.02, top + s * 0.62], [mid - s * 0.86, top + s * 1.22], [x - s * 0.38, y]);
    }
    /* The outer two of the second row: almost straight, down through the gaps between columns. */
    if (column !== 1) {
      const from = [mid + side * s * 0.46, top + s * 0.4];
      const to = [x - side * s * 0.42, y + s * 0.03];
      const drop = to[1] - from[1];
      return path(from, [from[0] + side * s * 0.1, from[1] + drop * 0.34], [to[0] - side * s * 0.14, to[1] - drop * 0.3], to);
    }
    /* The middle of the second row: a big arc round the right of the tile above it. */
    const from = [mid + s * 0.49, top + s * 0.06];
    const to = [x + s * 0.5, y + s * 0.1];
    return path(from, [mid + s * 1.55, top + s * 1.25], [mid + s * 1.6, to[1] - s * 0.95], to);
  });
}

export function AppHub({ name = "designs.here", logo = "/blocks/dock-designs.svg", apps = defaults }) {
  const map = useRef(null);
  const [paths, setPaths] = useState([]);
  const [on, setOn] = useState(-1);
  useLayoutEffect(() => {
    const draw = () => setPaths(wires(map.current));
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(map.current);
    return () => observer.disconnect();
  }, [apps.length]);
  return (
    <section className="dh-hub">
      <div className="dh-hub-map" ref={map}>
        <svg className="dh-hub-wires" aria-hidden="true">
          {paths.map((d, i) => [
            <path key={"wire" + i} className="dh-hub-wire" pathLength="1" d={d} data-on={i === on ? "" : undefined} />,
            <path key={"spark" + i} className="dh-hub-spark" pathLength="1" d={d} style={{ animationDelay: 1.2 + i * 0.55 + "s" }} />,
          ])}
        </svg>
        <div className="dh-hub-core">
          <span className="dh-hub-logo">
            <img src={logo} alt="" width="120" height="120" />
          </span>
          <strong>{name}</strong>
        </div>
        <ul className="dh-hub-apps">
          {apps.map((app, i) => (
            <li key={app.name} onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(-1)}>
              <span className="dh-hub-tile" role="img" aria-label={app.name}>
                {app.mark}
              </span>
              <p>{app.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'side-nav',
    name: 'Side nav',
    group: 'Controls',
    kind: 'block',
    fit: 640,
    description: 'A grouped list of links for the side of a page. One coloured pill slides to the row you pick, like an iOS tab switch.',
    hasAccent: true,
    html: `<section class="dh-sidenav-frame">
  <nav class="dh-sidenav" aria-label="Library">
    <p>Actions</p>
    <a href="#">Button</a>
    <a href="#">Toolbar</a>
    <a href="#">Glow button <b>Pro</b></a>
    <p>Controls</p>
    <a href="#">Toggle</a>
    <a href="#" aria-current="page">Segmented control</a>
    <a href="#">Slider</a>
  </nav>
</section>`,
    css: `.dh-sidenav-frame {
  display: grid;
  justify-content: center;
  padding: 40px 20px;
  background: var(--dh-bg, #fff);
}
.dh-sidenav {
  --dh-sidenav-colour: var(--dh-accent, #2563ff);
  position: relative;
  display: flex;
  flex-direction: column;
  width: 240px;
  color: var(--dh-muted, #5c5c5c);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dh-sidenav p {
  margin: 0;
  padding: 18px 12px 6px;
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
}
.dh-sidenav p:first-child {
  padding-top: 0;
}
.dh-sidenav a {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  transition: color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-sidenav a[aria-current] {
  color: var(--dh-on-accent, #fff);
}
.dh-sidenav b {
  padding: 0 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dh-sidenav-colour) 14%, transparent);
  color: color-mix(in srgb, var(--dh-sidenav-colour) 80%, var(--dh-fg, #171717));
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  transition: background-color 200ms cubic-bezier(0.23, 1, 0.32, 1), color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-sidenav a[aria-current] b {
  background: rgb(255 255 255 / 0.22);
  color: inherit;
}
/* The chosen row is drawn like a pressed-in button: a soft top-to-bottom shade,
   a darker edge, a pale line along the top and a tinted drop beneath. */
.dh-sidenav::before,
.dh-sidenav:not([data-ready]) a[aria-current] {
  background: linear-gradient(180deg, color-mix(in srgb, var(--dh-sidenav-colour) 84%, #fff), var(--dh-sidenav-colour));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--dh-sidenav-colour) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-sidenav-colour) 40%, transparent),
    0 4px 8px -3px color-mix(in srgb, var(--dh-sidenav-colour) 45%, transparent);
}
/* One pill that slides to the chosen row, with a soft overshoot. */
.dh-sidenav[data-ready]::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 32px;
  border-radius: 8px;
  transform: translateY(var(--dh-sidenav-top));
  transition: transform 420ms cubic-bezier(0.3, 1.25, 0.4, 1);
}
.dh-sidenav[data-still]::before {
  transition: none;
}
.dh-sidenav a:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}
@media (hover: hover) {
  .dh-sidenav a:not([aria-current]):hover {
    color: var(--dh-fg, #171717);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-sidenav::before { transition: none; }
}
@media (pointer: coarse) {
  .dh-sidenav a,
  .dh-sidenav[data-ready]::before { height: 44px; }
  .dh-sidenav { font-size: 15px; }
}`,
    js: `document.querySelectorAll(".dh-sidenav").forEach((nav) => {
  if (nav.dataset.wired) return;
  nav.dataset.wired = "true";
  const links = [...nav.querySelectorAll("a")];

  const place = (animate) => {
    const chosen = nav.querySelector("a[aria-current]");
    if (!chosen) return;
    nav.toggleAttribute("data-still", !animate);
    nav.style.setProperty("--dh-sidenav-top", chosen.offsetTop + "px");
    nav.setAttribute("data-ready", "");
  };

  links.forEach((link) =>
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") event.preventDefault();
      links.forEach((other) => other.removeAttribute("aria-current"));
      link.setAttribute("aria-current", "page");
      place(true);
    }),
  );

  place(false);
  new ResizeObserver(() => place(false)).observe(nav);
});`,
    react: `import { useLayoutEffect, useRef } from "react";
import "./side-nav.css";

export function SideNav({ groups, current, onNavigate, label = "Sections" }) {
  const nav = useRef(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const element = nav.current;
    const place = (animate) => {
      const chosen = element.querySelector("a[aria-current]");
      if (!chosen) return;
      element.toggleAttribute("data-still", !animate);
      element.style.setProperty("--dh-sidenav-top", chosen.offsetTop + "px");
      element.setAttribute("data-ready", "");
    };
    place(!first.current);
    first.current = false;
    const watcher = new ResizeObserver(() => place(false));
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [current]);

  return (
    <nav className="dh-sidenav" aria-label={label} ref={nav}>
      {groups.map((group) => (
        <div key={group.title} style={{ display: "contents" }}>
          <p>{group.title}</p>
          {group.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === current ? "page" : undefined}
              onClick={(event) => onNavigate?.(item.href, event)}
            >
              {item.label}
              {item.tag && <b>{item.tag}</b>}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}`,
  },
  {
    slug: 'slider',
    name: 'Slider',
    group: 'Controls',
    description: 'A range input with a filled track and a round thumb.',
    hasAccent: true,
    html: `<input class="dh-slider" type="range" min="0" max="100" value="62" aria-label="Volume" />`,
    css: `.dh-slider {
  --dh-value: 62%;
  -webkit-appearance: none;
  appearance: none;
  width: 13em;
  height: 1.4em;
  margin: 0;
  background: transparent;
  font-size: 1em;
  cursor: pointer;
}
.dh-slider::-webkit-slider-runnable-track {
  height: 0.3em;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--dh-accent, var(--dh-fg, #171717)) var(--dh-value),
    var(--dh-edge, #d6d6d2) var(--dh-value)
  );
}
.dh-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 1.4em;
  height: 1.4em;
  margin-top: -0.55em;
  border: 0;
  border-radius: 50%;
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-slider::-moz-range-track {
  height: 0.3em;
  border-radius: 999px;
  background: var(--dh-edge, #d6d6d2);
}
.dh-slider::-moz-range-progress {
  height: 0.3em;
  border-radius: 999px;
  background: var(--dh-accent, var(--dh-fg, #171717));
}
.dh-slider::-moz-range-thumb {
  width: 1.4em;
  height: 1.4em;
  border: 0;
  border-radius: 50%;
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-slider:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 4px;
  border-radius: 999px;
}`,
    js: `document.querySelectorAll(".dh-slider").forEach((slider) => {
  const paint = () => {
    const share = (slider.value - slider.min) / (slider.max - slider.min);
    slider.style.setProperty("--dh-value", share * 100 + "%");
  };
  slider.addEventListener("input", paint);
  paint();
});`,
    react: `import "./slider.css";

export function Slider({ value, onChange, min = 0, max = 100, label }) {
  const share = ((value - min) / (max - min)) * 100;
  return (
    <input
      className="dh-slider"
      type="range"
      min={min}
      max={max}
      value={value}
      aria-label={label}
      style={{ "--dh-value": share + "%" }}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  );
}`,
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    group: 'Forms',
    description: 'A checkbox with its label, drawn in CSS and built on a real input.',
    hasAccent: true,
    html: `<label class="dh-check">
  <input type="checkbox" checked />
  <span aria-hidden="true"></span>
  Remember me
</label>`,
    css: `.dh-check {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  color: var(--dh-fg, #171717);
  font-size: 1em;
  cursor: pointer;
}
.dh-check input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.dh-check span {
  display: grid;
  place-items: center;
  width: 1.3em;
  height: 1.3em;
  border-radius: 0.36em;
  background: var(--dh-well, #ededeb);
  box-shadow: inset 0 0 0 1px var(--dh-edge, #d6d6d2);
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-check span::after {
  content: "";
  width: 0.6em;
  height: 0.32em;
  border-left: 0.13em solid var(--dh-on-accent, var(--dh-bg, #fff));
  border-bottom: 0.13em solid var(--dh-on-accent, var(--dh-bg, #fff));
  opacity: 0;
  transform: translateY(-0.06em) rotate(-45deg);
  transition: opacity 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-check input:checked + span {
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: none;
}
.dh-check input:checked + span::after {
  opacity: 1;
}
.dh-check input:focus-visible + span {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}`,
    react: `import "./checkbox.css";

export function Checkbox({ checked, onChange, children }) {
  return (
    <label className="dh-check">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span aria-hidden="true" />
      {children}
    </label>
  );
}`,
  },
  {
    slug: 'key-chip',
    name: 'Key chip',
    group: 'Actions',
    description: 'Keyboard keys for showing a shortcut, such as Command K.',
    hasAccent: false,
    html: `<kbd class="dh-key">⌘</kbd>
<kbd class="dh-key">K</kbd>`,
    css: `.dh-key {
  display: inline-grid;
  place-items: center;
  min-width: 2.2em;
  height: 2.2em;
  padding: 0 0.5em;
  border-radius: 0.5em;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9em;
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 0.15em 0 var(--dh-edge, #d6d6d2);
}`,
    react: `import "./key-chip.css";

export function KeyChip({ children }) {
  return <kbd className="dh-key">{children}</kbd>;
}`,
  },
  {
    slug: 'dither-wave',
    name: 'Dithered wave',
    group: 'Backgrounds',
    kind: 'block',
    description: 'A solid field that breaks into a dot grid and dissolves downward, with a slow tide.',
    hasAccent: true,
    html: `<section class="dh-wave">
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
</section>`,
    css: `.dh-wave {
  --dh-wave-colour: var(--dh-accent, #2563ff);
  position: relative;
  overflow: hidden;
  min-height: 600px;
  background: var(--dh-bg, #fff);
  color: #fff;
  font-size: 14px;
  line-height: 1.5;
}
.dh-wave-art {
  position: absolute;
  inset: 0 0 auto;
  width: 100%;
  height: 620px;
  pointer-events: none;
}
.dh-wave-deep,
.dh-wave-top {
  stop-color: color-mix(in srgb, var(--dh-wave-colour) 82%, #000);
  fill: color-mix(in srgb, var(--dh-wave-colour) 82%, #000);
}
.dh-wave-mid {
  stop-color: var(--dh-wave-colour);
}
.dh-wave-pale {
  stop-color: color-mix(in srgb, var(--dh-wave-colour) 60%, var(--dh-bg, #fff));
}
.dh-wave-foam {
  fill: color-mix(in srgb, var(--dh-wave-colour) 28%, var(--dh-bg, #fff));
}
@keyframes dh-wave-tide {
  from { transform: translate3d(0, -6px, 0); }
  to { transform: translate3d(0, 22px, 0); }
}
.dh-wave-tide {
  animation: dh-wave-tide 7s ease-in-out infinite alternate;
  will-change: transform;
}
.dh-wave-tide--slow {
  animation-duration: 9s;
  animation-delay: -3s;
}
.dh-wave-content {
  position: relative;
  padding: 104px 32px 0;
  text-align: center;
}
.dh-wave h1 {
  margin: 0;
  font-size: 52px;
  font-weight: 500;
  line-height: 1.06;
  letter-spacing: -0.04em;
}
.dh-wave p {
  max-width: 380px;
  margin: 16px auto 0;
  font-size: 15px;
}
@media (max-width: 640px) {
  .dh-wave h1 { font-size: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-wave-tide { animation: none; }
}`,
    react: `import "./dither-wave.css";

const WAVE = "M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z";
const FOAM = "M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z";
const SOLID = "M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z";

export function DitherWave({ children }) {
  return (
    <section className="dh-wave">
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
      <div className="dh-wave-content">{children}</div>
    </section>
  );
}`,
  },
  {
    slug: 'hero',
    name: 'Hero with nav',
    group: 'Blocks',
    kind: 'block',
    description: 'A landing page opener over a dusk photograph, with a centred nav, a headline, one action and a product screenshot.',
    hasAccent: false,
    uses: ['button'],
    html: `<section class="dh-hero">
  <div class="dh-hero-scene">
    <header class="dh-hero-nav">
      <a class="dh-hero-brand" href="#"><svg class="dh-hero-logo" role="img" aria-label="Sutrix" viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg></a>
      <nav>
        <a href="#">About</a>
        <a href="#">Features</a>
        <a href="#">What you get</a>
        <a href="#">Pricing</a>
      </nav>
      <div class="dh-hero-account">
        <a href="#">Log in</a>
        <a class="dh-button" href="#">Get started</a>
      </div>
    </header>
    <div class="dh-hero-body">
      <h1>Your servers deserve a clearer view.</h1>
      <p>Sutrix shows every project, machine and deploy in one place your whole team can read.</p>
      <a class="dh-button" href="#">Get started free</a>
    </div>
    <div class="dh-hero-shot">
      <img src="/blocks/hero-dashboard.jpg" alt="The product: a projects table showing each project's stack, machine, domain and status" width="2000" height="1257" />
    </div>
  </div>
  <div class="dh-hero-intro">
    <p class="dh-hero-tag">Intro</p>
    <p>Sutrix is a control panel built for teams without an ops person. Projects, machines and deploys sit in one place, under one login.</p>
    <p>Every project shows where it runs and who deployed it. When something goes down, you know which machine to look at.</p>
  </div>
</section>`,
    css: `.dh-hero {
  container-type: inline-size;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-size: 14px;
  line-height: 1.5;
}
.dh-hero a {
  text-decoration: none;
}
.dh-hero a:not(.dh-button) {
  color: inherit;
}

.dh-hero-scene {
  position: relative;
  overflow: hidden;
  padding: 0 32px;
  background: #0e0e11 url("/blocks/hero-dusk.jpg") 50% 78% / cover no-repeat;
  color: #fff;
}
.dh-hero-scene::before,
.dh-hero-scene::after {
  content: "";
  position: absolute;
  inset: auto -2px -2px;
  z-index: 2;
  pointer-events: none;
}
.dh-hero-scene::before {
  height: 300px;
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
  -webkit-mask-image: linear-gradient(transparent, #000 60%);
  mask-image: linear-gradient(transparent, #000 60%);
}
.dh-hero-scene::after {
  --fade: var(--dh-bg, #fff);
  height: 240px;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  -webkit-mask-image: linear-gradient(transparent, #000 55%);
  mask-image: linear-gradient(transparent, #000 55%);
  background: linear-gradient(
    transparent 0%,
    color-mix(in srgb, var(--fade) 6%, transparent) 22%,
    color-mix(in srgb, var(--fade) 24%, transparent) 42%,
    color-mix(in srgb, var(--fade) 55%, transparent) 62%,
    color-mix(in srgb, var(--fade) 84%, transparent) 80%,
    var(--fade) 94%
  );
}

.dh-hero-nav {
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  max-width: 1000px;
  height: 60px;
  margin: 0 auto;
  font-size: 13px;
}
.dh-hero-brand {
  display: flex;
  justify-self: start;
}
.dh-hero-logo {
  display: block;
  width: auto;
  height: 20px;
}
.dh-hero-nav nav {
  display: flex;
  gap: 36px;
  color: rgb(255 255 255 / 0.78);
}
.dh-hero-account {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 16px;
  color: rgb(255 255 255 / 0.78);
}
.dh-hero-account,
.dh-hero-body {
  --dh-fg: #f4f4f5;
  --dh-bg: #17171a;
}
.dh-hero-account .dh-button {
  font-size: 13px;
}

.dh-hero-body {
  position: relative;
  z-index: 3;
  max-width: 620px;
  margin: 0 auto;
  padding: 64px 0 60px;
  text-align: center;
}
.dh-hero-body .dh-button {
  margin-top: 28px;
  font-size: 15px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.3), 0 10px 24px -8px rgb(0 0 0 / 0.5);
}
.dh-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 26px;
  margin: 0;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.05);
  color: rgb(255 255 255 / 0.92);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  box-shadow: inset 0 0 0 0.5px rgb(255 255 255 / 0.28);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
.dh-hero-tag::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.75;
}
.dh-hero h1 {
  margin: 0;
  font-size: 50px;
  font-weight: 400;
  line-height: 1.12;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.dh-hero-body > p {
  max-width: 380px;
  margin: 18px auto 0;
  color: rgb(255 255 255 / 0.78);
}

.dh-hero-shot {
  position: relative;
  z-index: 1;
  max-width: 920px;
  margin: 0 auto;
  padding: 5px 5px 0;
  border-radius: 16px 16px 0 0;
  background: rgb(255 255 255 / 0.08);
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1), 0 30px 80px -10px rgb(0 0 0 / 0.7);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.dh-hero-shot img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px 12px 0 0;
}
.dh-hero-shot {
  -webkit-mask-image: linear-gradient(#000 62%, transparent 98%);
  mask-image: linear-gradient(#000 62%, transparent 98%);
}

.dh-hero-intro {
  position: relative;
  z-index: 3;
  margin-top: -2px;
  padding: 74px max(32px, calc(50% - 250px)) 88px;
  background: var(--dh-bg, #fff);
}
.dh-hero-intro .dh-hero-tag {
  background: transparent;
  color: var(--dh-muted, #5c5c5c);
  box-shadow: inset 0 0 0 0.5px var(--dh-faint, #8a8a8a);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.dh-hero-intro p:not(.dh-hero-tag) {
  margin-top: 20px;
  margin-bottom: 0;
  color: var(--dh-muted, #5c5c5c);
  font-size: 20px;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

@container (max-width: 720px) {
  .dh-hero-scene { padding: 0 20px; }
  .dh-hero-nav { grid-template-columns: 1fr auto; }
  .dh-hero-nav nav,
  .dh-hero-account > a:first-child { display: none; }
  .dh-hero-body { padding: 44px 0 44px; }
  .dh-hero h1 { font-size: 34px; }
  .dh-hero-body .dh-button { height: 44px; }
  .dh-hero-scene::before { height: 200px; }
  .dh-hero-scene::after { height: 160px; }
  .dh-hero-intro { padding: 50px max(20px, calc(50% - 250px)) 56px; }
  .dh-hero-intro p:not(.dh-hero-tag) { font-size: 18px; }
}`,
    react: `import "./hero.css";
import "./button.css";
import { Logo } from "./logo";

const links = ["About", "Features", "What you get", "Pricing"];
export function Hero() {
  return (
    <section className="dh-hero">
      <div className="dh-hero-scene">
        <header className="dh-hero-nav">
          <a className="dh-hero-brand" href="/"><Logo className="dh-hero-logo" /></a>
          <nav>
            {links.map((link) => (
              <a key={link} href="#">{link}</a>
            ))}
          </nav>
          <div className="dh-hero-account">
            <a href="#">Log in</a>
            <a className="dh-button" href="#">Get started</a>
          </div>
        </header>
        <div className="dh-hero-body">
          <h1>Your servers deserve a clearer view.</h1>
          <p>
            Sutrix shows every project, machine and deploy in one place your
            whole team can read.
          </p>
          <a className="dh-button" href="#">Get started free</a>
        </div>
        <div className="dh-hero-shot">
          <img
            src="/blocks/hero-dashboard.jpg"
            alt="The product: a projects table showing each project's stack, machine, domain and status"
            width="2000"
            height="1257"
          />
        </div>
      </div>
      <div className="dh-hero-intro">
        <p className="dh-hero-tag">Intro</p>
        <p>
          Sutrix is a control panel built for teams without an ops person.
          Projects, machines and deploys sit in one place, under one login.
        </p>
        <p>
          Every project shows where it runs and who deployed it. When something
          goes down, you know which machine to look at.
        </p>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'hero-grid',
    name: 'Hero with grid and glow',
    group: 'Blocks',
    kind: 'block',
    description: 'A dark landing page opener on a ruled grid: nav, a split headline, a product window, a quote and customer logos over a blue glow.',
    hasAccent: false,
    html: `<section class="dh-grid">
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
</section>`,
    css: `.dh-grid {
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  background: #050507;
  color: #e6e8ee;
  font-family: "Inter Variable", Inter, system-ui, sans-serif;
  font-size: 15px;
  line-height: 1.5;
}
.dh-grid::before,
.dh-grid::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 1440px;
  height: 1485px;
  margin-left: -720px;
  pointer-events: none;
}
.dh-grid::before {
  background:
    radial-gradient(ellipse 700px 420px at 240px 1140px, rgb(42 34 230 / 0.55), transparent),
    radial-gradient(ellipse 640px 400px at 760px 1170px, rgb(21 80 255 / 0.6), transparent),
    radial-gradient(ellipse 520px 360px at 1290px 1170px, rgb(47 140 255 / 0.6), transparent),
    radial-gradient(ellipse 380px 200px at 730px 1250px, rgb(90 169 255 / 0.4), transparent),
    radial-gradient(ellipse 340px 220px at 1330px 1235px, rgb(168 216 255 / 0.5), transparent),
    linear-gradient(rgb(16 16 20 / 0.86), rgb(10 10 13 / 0.88) 27%, rgb(10 10 13 / 0.8) 48%, rgb(9 9 12 / 0.56) 69%, rgb(9 9 12 / 0.16) 87%, rgb(8 8 11 / 0.04)),
    radial-gradient(ellipse 760px 500px at 240px 1040px, #2a22e6, transparent),
    radial-gradient(ellipse 700px 440px at 760px 1070px, #1550ff, transparent),
    radial-gradient(ellipse 560px 390px at 1290px 1070px, #2f8cff, transparent),
    radial-gradient(ellipse 420px 230px at 730px 1150px, rgb(90 169 255 / 0.7), transparent),
    radial-gradient(ellipse 370px 240px at 1330px 1135px, rgb(168 216 255 / 0.85), transparent);
}
.dh-grid::after {
  width: 100%;
  height: 100%;
  margin-left: -50%;
  background: url("/blocks/grid-hero-noise.png") 0 0 / 256px 256px;
  opacity: 0.45;
}
.dh-grid a {
  color: inherit;
  text-decoration: none;
}
.dh-grid img {
  display: block;
}

.dh-grid-inner {
  position: relative;
  z-index: 1;
  margin: 0 max(80px, calc(50% - 570px));
  padding-bottom: 89px;
}
.dh-grid-inner::before,
.dh-grid-inner::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgb(255 255 255 / 0.12);
}
.dh-grid-inner::before {
  left: -32px;
}
.dh-grid-inner::after {
  right: -32px;
}
.dh-grid-nav,
.dh-grid-hero,
.dh-grid-quote,
.dh-grid-stage {
  position: relative;
}
.dh-grid-nav::after,
.dh-grid-hero::after,
.dh-grid-quote::after,
.dh-grid-stage::before,
.dh-grid-stage::after {
  content: "";
  position: absolute;
  right: -100vw;
  bottom: 0;
  left: -100vw;
  height: 1px;
  background: rgb(255 255 255 / 0.12);
}

.dh-grid-nav {
  display: flex;
  align-items: center;
  gap: 26px;
  height: 85px;
  color: #c9cdd6;
  font: 500 13px/16px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace;
  letter-spacing: 0.02em;
}
.dh-grid-nav > a:first-child {
  margin-right: 18px;
}
.dh-grid-nav nav {
  display: flex;
  gap: 26px;
  text-transform: uppercase;
}
.dh-grid-nav nav a {
  display: flex;
  align-items: center;
  gap: 4px;
}
.dh-grid-nav nav svg {
  width: 12px;
  height: 12px;
}
.dh-grid-signin {
  margin-left: auto;
  white-space: nowrap;
}

.dh-grid a.dh-grid-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  overflow: hidden;
  box-sizing: border-box;
  padding: 0 18px;
  border: 1px solid rgb(190 215 255 / 0.85);
  border-radius: 8px;
  background: linear-gradient(#3a68ff, #2550f2 55%, #4a82ff) border-box;
  color: #f0f5ff;
  font: 500 15px/18px "Inter Variable", Inter, system-ui, sans-serif;
  letter-spacing: -0.01em;
  white-space: nowrap;
  box-shadow:
    inset 0 -8px 16px rgb(190 215 255 / 0.45),
    inset 0 1px 0 rgb(255 255 255 / 0.35),
    0 0 18px rgb(47 107 255 / 0.75),
    0 0 52px rgb(47 107 255 / 0.45);
  transition: filter 150ms cubic-bezier(0.23, 1, 0.32, 1), scale 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-grid a.dh-grid-button::before {
  content: "";
  position: absolute;
  inset: 66% 12% -24%;
  border-radius: 50%;
  background: #d6e6ff;
  opacity: 0.85;
  filter: blur(9px);
}
.dh-grid-button svg {
  position: relative;
  width: 14px;
  height: 14px;
}
.dh-grid a.dh-grid-button--small {
  gap: 5px;
  height: 32px;
  padding: 0 12px;
  border-radius: 6px;
  font: inherit;
  letter-spacing: inherit;
  box-shadow:
    inset 0 -6px 12px rgb(190 215 255 / 0.4),
    inset 0 1px 0 rgb(255 255 255 / 0.35),
    0 0 12px rgb(47 107 255 / 0.65),
    0 0 32px rgb(47 107 255 / 0.35);
}
.dh-grid-button--small svg {
  width: 12px;
  height: 12px;
}
.dh-grid-ghost {
  display: inline-flex;
  align-items: center;
  height: 42px;
  box-sizing: border-box;
  padding: 0 18px;
  border: 1px solid rgb(255 255 255 / 0.16);
  border-radius: 8px;
  background: rgb(255 255 255 / 0.04);
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1), scale 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-grid a.dh-grid-button:active,
.dh-grid-ghost:active {
  scale: 0.97;
}
@media (hover: hover) {
  .dh-grid a.dh-grid-button:hover {
    filter: brightness(1.1);
  }
  .dh-grid-ghost:hover {
    background: rgb(255 255 255 / 0.09);
  }
}

.dh-grid-hero {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 40px;
  padding: 65px 0 20px;
}
.dh-grid h1 {
  max-width: 520px;
  margin: 0;
  color: #fff;
  font: 500 52px/54px "Geist Variable", Geist, system-ui, sans-serif;
  letter-spacing: -0.045em;
}
.dh-grid-actions {
  display: flex;
  gap: 10px;
  margin-top: 30px;
}
.dh-grid-hero > p {
  flex: none;
  width: 430px;
  margin: 0;
  padding-top: 76px;
  color: #c5cad3;
  font-size: 17px;
  line-height: 27px;
  letter-spacing: -0.01em;
}

.dh-grid-stage {
  padding: 32px 0 52px;
}
.dh-grid-stage::before {
  top: 310px;
  bottom: auto;
}
.dh-grid-stage::after {
  top: 620px;
  bottom: auto;
}
.dh-grid-window {
  position: relative;
  z-index: 1;
  padding: 10px;
  border: 1px solid rgb(255 255 255 / 0.12);
  border-radius: 18px;
  background: rgb(255 255 255 / 0.05);
  box-shadow: 0 40px 100px rgb(0 0 0 / 0.55), 0 0 0 1px rgb(0 0 0 / 0.4);
  -webkit-backdrop-filter: blur(24px);
  backdrop-filter: blur(24px);
}
.dh-grid-screen {
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.08);
  border-radius: 10px;
  background: #0a0a0a;
}
.dh-grid-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
}
.dh-grid-bar span {
  position: absolute;
  left: 18px;
  display: flex;
  gap: 6px;
}
.dh-grid-bar i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ff5f57;
}
.dh-grid-bar i:nth-child(2) {
  background: #febc2e;
}
.dh-grid-bar i:nth-child(3) {
  background: #28c840;
}
.dh-grid-bar b {
  width: 216px;
  border: 1px solid #2a2a2a;
  border-radius: 6px;
  color: #d4d4d4;
  font-size: 10px;
  font-weight: 500;
  line-height: 20px;
  text-align: center;
}
.dh-grid-screen > img {
  width: 100%;
  height: auto;
  aspect-ratio: 1118 / 577;
  object-fit: cover;
  object-position: top;
}

.dh-grid-quote {
  margin: 0;
  padding-bottom: 31px;
  text-align: center;
}
.dh-grid-quote figcaption {
  color: #eef1f6;
  font: 500 18px/22px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace;
  letter-spacing: -0.02em;
}
.dh-grid-quote blockquote {
  max-width: 380px;
  margin: 14px auto;
  line-height: 23px;
  letter-spacing: -0.005em;
}
.dh-grid-quote p {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0;
  padding-top: 4px;
  color: #dce3f0;
  font-size: 13px;
  font-weight: 500;
}
.dh-grid-quote p img {
  border-radius: 50%;
}
.dh-grid-trust {
  padding-top: 31px;
  text-align: center;
}
.dh-grid-trust p {
  margin: 0 0 28px;
  font-size: 14px;
  font-weight: 500;
  line-height: 17px;
  letter-spacing: -0.01em;
}
.dh-grid-trust div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 24px 52px;
}

@container (max-width: 820px) {
  .dh-grid-inner { margin: 0 20px; padding-bottom: 56px; }
  .dh-grid-inner::before,
  .dh-grid-inner::after { display: none; }
  .dh-grid-nav { height: 64px; gap: 16px; }
  .dh-grid-nav nav { display: none; }
  .dh-grid-hero { flex-direction: column; gap: 20px; padding: 40px 0 28px; }
  .dh-grid h1 { font-size: 36px; line-height: 38px; }
  .dh-grid-actions { flex-wrap: wrap; margin-top: 24px; }
  .dh-grid-hero > p { width: auto; padding-top: 0; font-size: 16px; line-height: 25px; }
  .dh-grid-stage { padding: 24px 0 40px; }
  .dh-grid-stage::before,
  .dh-grid-stage::after { display: none; }
  .dh-grid-window { padding: 6px; border-radius: 14px; }
  .dh-grid-bar { height: 32px; }
  .dh-grid-bar b { display: none; }
  .dh-grid-trust div { gap: 20px 32px; }
}`,
    react: `import "./hero-grid.css";

const clients = [
  { width: 32, height: 26 },
  { width: 121, height: 18 },
  { width: 29, height: 26 },
  { width: 57, height: 26 },
  { width: 110, height: 26 },
  { width: 120, height: 20 },
  { width: 31, height: 26 },
];

function Chevron({ d = "m6 9 6 6 6-6" }) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
const Arrow = () => <Chevron d="m9 18 6-6-6-6" />;

export function HeroGrid() {
  return (
    <section className="dh-grid">
      <div className="dh-grid-inner">
        <header className="dh-grid-nav">
          <a href="/"><img src="/blocks/grid-hero-logo.svg" alt="Sutrix" width="120" height="21" /></a>
          <nav>
            <a href="#">Product <Chevron /></a>
            <a href="#">Docs <Chevron /></a>
            <a href="#">Pricing</a>
            <a href="#">Changelog</a>
          </nav>
          <a className="dh-grid-signin" href="#">Sign in</a>
          <a className="dh-grid-button dh-grid-button--small" href="#">Start free <Arrow /></a>
        </header>
        <div className="dh-grid-hero">
          <div>
            <h1>Know your numbers. Without building another dashboard.</h1>
            <div className="dh-grid-actions">
              <a className="dh-grid-button" href="#">Build your first report <Arrow /></a>
              <a className="dh-grid-ghost" href="#">Talk to sales</a>
            </div>
          </div>
          <p>
            Connect your data, track what matters and share live reports with your
            team, from the tools you already use or straight from ours.
          </p>
        </div>
        <div className="dh-grid-stage">
          <div className="dh-grid-window">
            <div className="dh-grid-screen">
              <div className="dh-grid-bar">
                <span><i /><i /><i /></span>
                <b>app.logoipsum.com</b>
              </div>
              <img
                src="/blocks/grid-hero-app.png"
                alt="The product: a dashboard with four figures and a chart of visitors over three months"
                width="2668"
                height="2824"
              />
            </div>
          </div>
        </div>
        <figure className="dh-grid-quote">
          <figcaption>fieldnote</figcaption>
          <blockquote>
            “We replaced four reporting tools in a weekend. The numbers, the charts and the alerts just work.”
          </blockquote>
          <p><img src="/blocks/grid-hero-avatar.jpg" alt="" width="32" height="32" /> Jordan Ellis, Head of Data</p>
        </figure>
        <div className="dh-grid-trust">
          <p>Trusted by teams at the world’s leading companies.</p>
          <div>
            {clients.map((size, index) => (
              <img key={index} src={"/blocks/grid-hero-client-" + (index + 1) + ".svg"} alt="Sutrix" {...size} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'sign-in',
    name: 'Sign-in page',
    group: 'Blocks',
    kind: 'block',
    description: 'A dark sign-in page: email and password, two other ways in, on a ruled frame with a blue glow rising from below.',
    hasAccent: false,
    html: `<section class="dh-signin">
  <div class="dh-signin-frame">
    <header>
      <a href="#"><img src="/blocks/grid-hero-logo.svg" alt="Sutrix" width="120" height="21" /></a>
      <p>New to Sutrix? <a class="dh-signin-ghost" href="#">Create an account</a></p>
    </header>
    <main>
      <form action="#">
        <p class="dh-signin-label">Sign in</p>
        <h1>Welcome back.</h1>
        <p>Sign in to continue.</p>
        <label>
          <span>Email address</span>
          <input type="email" name="email" placeholder="email@example.com" autocomplete="email" required />
        </label>
        <label>
          <span>Password <a href="#">Forgot your password?</a></span>
          <input type="password" name="password" placeholder="Your password" autocomplete="current-password" required />
        </label>
        <button class="dh-signin-primary" type="submit">Sign in</button>
        <div class="dh-signin-others">
          <button class="dh-signin-ghost" type="button"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg> Google</button>
          <button class="dh-signin-ghost" type="button"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg> GitHub</button>
        </div>
        <a class="dh-signin-more" href="#">Sign in with a passkey or single sign-on</a>
      </form>
    </main>
    <footer>
      <p>© 2026 Sutrix Inc.</p>
      <p>By continuing you agree to our <a href="#">Terms</a> and <a href="#">Privacy policy</a>.</p>
    </footer>
  </div>
</section>`,
    css: `.dh-signin {
  --side: min(118px, 8.2cqw);
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  background: #0a0c13;
  color: #fff;
  font-family: "Inter Variable", Inter, system-ui, sans-serif;
  font-size: 14px;
  line-height: 18px;
}
.dh-signin::before {
  content: "";
  position: absolute;
  inset: 330px 0 0;
  background: url("/blocks/sign-in-glow.jpg") center top / cover no-repeat;
  -webkit-mask-image: linear-gradient(transparent, #000 38%);
  mask-image: linear-gradient(transparent, #000 38%);
}
.dh-signin::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    rgb(21 23 32 / 0.86),
    rgb(17 19 28 / 0.9) 10.8%,
    rgb(21 23 32 / 0.88) 10.8%,
    rgb(16 18 27 / 0.8) 46%,
    rgb(13 15 23 / 0.5) 89.3%,
    rgb(13 15 23 / 0.4)
  );
}
.dh-signin p,
.dh-signin h1 {
  margin: 0;
}
.dh-signin a {
  color: inherit;
  text-decoration: none;
}

.dh-signin-frame {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 900px;
  margin: 0 var(--side);
  border: solid rgb(255 255 255 / 0.1);
  border-width: 0 1px;
}
.dh-signin-frame::before,
.dh-signin-frame::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: var(--side);
  background: repeating-linear-gradient(-45deg, rgb(255 255 255 / 0.085) 0 1px, transparent 1px 7.8px);
}
.dh-signin-frame::before {
  right: 100%;
}
.dh-signin-frame::after {
  left: 100%;
}

.dh-signin header,
.dh-signin footer {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 96px;
  padding: 0 40px;
}
.dh-signin header {
  border-bottom: 1px solid rgb(255 255 255 / 0.08);
  color: rgb(255 255 255 / 0.56);
}
.dh-signin header img {
  display: block;
}
.dh-signin header p {
  display: flex;
  align-items: center;
  gap: 14px;
}
.dh-signin footer {
  border-top: 1px solid rgb(255 255 255 / 0.08);
  color: rgb(255 255 255 / 0.4);
  font-size: 12.5px;
}
.dh-signin footer p:first-child {
  font: 11px/14px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.dh-signin footer a {
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.25);
  text-underline-offset: 3px;
}

.dh-signin main {
  display: flex;
  flex: 1;
  justify-content: center;
}
.dh-signin form {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  max-width: 400px;
  box-sizing: border-box;
  padding: 48px 36px;
  border: solid;
  border-width: 0 1px;
  border-image: linear-gradient(rgb(255 255 255 / 0.08), rgb(255 255 255 / 0.03)) 1;
}
.dh-signin-label {
  color: #95bbf7;
  font: 500 12px/16px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.dh-signin h1 {
  margin: 10px 0;
  font: 500 38px/42px "Geist Variable", Geist, system-ui, sans-serif;
  letter-spacing: -0.045em;
}
.dh-signin h1 + p {
  margin-bottom: 28px;
  color: rgb(255 255 255 / 0.6);
  font-size: 14.5px;
  line-height: 22px;
}
.dh-signin label {
  display: block;
  margin-bottom: 14px;
}
.dh-signin label span {
  display: flex;
  justify-content: space-between;
  margin-bottom: 7px;
  color: rgb(255 255 255 / 0.72);
  font-size: 13px;
  font-weight: 500;
  line-height: 16px;
}
.dh-signin label a {
  color: rgb(255 255 255 / 0.5);
  font-weight: 400;
}
.dh-signin input {
  width: 100%;
  height: 44px;
  box-sizing: border-box;
  padding: 0 14px;
  border: 1px solid rgb(255 255 255 / 0.1);
  border-top-color: rgb(255 255 255 / 0.14);
  border-radius: 10px;
  background: #10121a;
  color: #fff;
  font: inherit;
  font-size: 14.5px;
  outline: none;
  transition: border-color 150ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signin input::placeholder {
  color: rgb(255 255 255 / 0.36);
}
.dh-signin input:focus-visible {
  border-color: #6f94f0;
  box-shadow: 0 0 0 3px rgb(92 137 237 / 0.25);
}

.dh-signin button,
.dh-signin-ghost {
  font: 500 14px/18px "Inter Variable", Inter, system-ui, sans-serif;
  cursor: pointer;
  transition: filter 150ms cubic-bezier(0.23, 1, 0.32, 1), background-color 150ms cubic-bezier(0.23, 1, 0.32, 1), scale 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signin button:active,
.dh-signin-ghost:active {
  scale: 0.98;
}
.dh-signin :is(button, a):focus-visible {
  outline: 2px solid #95bbf7;
  outline-offset: 2px;
}
.dh-signin-primary {
  height: 44px;
  margin-top: 14px;
  border: 1px solid rgb(190 215 255 / 0.5);
  border-radius: 10px;
  background: linear-gradient(#5c89ed, #3a5cdd 55%, #4e73eb) border-box;
  color: #fff;
  font-size: 14.5px;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.28), 0 8px 20px -8px rgb(58 92 221 / 0.7);
}
.dh-signin .dh-signin-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 34px;
  padding: 0 14px;
  border: 1px solid rgb(255 255 255 / 0.12);
  border-radius: 9px;
  background: rgb(255 255 255 / 0.04);
  color: rgb(255 255 255 / 0.9);
  white-space: nowrap;
}
.dh-signin-others {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 10px;
}
.dh-signin-others .dh-signin-ghost {
  height: 44px;
  border-radius: 10px;
  background: rgb(255 255 255 / 0.03);
}
.dh-signin-others svg {
  width: 15px;
  height: 15px;
}
.dh-signin a.dh-signin-more {
  margin-top: 28px;
  color: rgb(255 255 255 / 0.5);
  font-size: 13px;
  line-height: 16px;
  text-align: center;
}
@media (hover: hover) {
  .dh-signin-primary:hover {
    filter: brightness(1.08);
  }
  .dh-signin .dh-signin-ghost:hover {
    background: rgb(255 255 255 / 0.08);
  }
  .dh-signin :is(label a, a.dh-signin-more, footer a):hover {
    color: #fff;
  }
}

@container (max-width: 720px) {
  .dh-signin-frame { min-height: 720px; margin: 0; border: 0; }
  .dh-signin-frame::before,
  .dh-signin-frame::after { display: none; }
  .dh-signin header { height: 72px; padding: 0 20px; }
  .dh-signin header p { font-size: 0; gap: 0; }
  .dh-signin form { max-width: 440px; padding: 40px 20px; border: 0; }
  .dh-signin footer { flex-direction: column; justify-content: center; gap: 8px; height: auto; padding: 20px; text-align: center; }
}`,
    react: `import "./sign-in.css";

function Google() {
  return <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg>;
}
function GitHub() {
  return <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>;
}

export function SignIn({ onSubmit }) {
  return (
    <section className="dh-signin">
      <div className="dh-signin-frame">
        <header>
          <a href="/"><img src="/blocks/grid-hero-logo.svg" alt="Sutrix" width="120" height="21" /></a>
          <p>New to Sutrix? <a className="dh-signin-ghost" href="#">Create an account</a></p>
        </header>
        <main>
          <form onSubmit={onSubmit}>
            <p className="dh-signin-label">Sign in</p>
            <h1>Welcome back.</h1>
            <p>Sign in to continue.</p>
            <label>
              <span>Email address</span>
              <input type="email" name="email" placeholder="email@example.com" autoComplete="email" required />
            </label>
            <label>
              <span>Password <a href="#">Forgot your password?</a></span>
              <input type="password" name="password" placeholder="Your password" autoComplete="current-password" required />
            </label>
            <button className="dh-signin-primary" type="submit">Sign in</button>
            <div className="dh-signin-others">
              <button className="dh-signin-ghost" type="button"><Google /> Google</button>
              <button className="dh-signin-ghost" type="button"><GitHub /> GitHub</button>
            </div>
            <a className="dh-signin-more" href="#">Sign in with a passkey or single sign-on</a>
          </form>
        </main>
        <footer>
          <p>© 2026 Sutrix Inc.</p>
          <p>By continuing you agree to our <a href="#">Terms</a> and <a href="#">Privacy policy</a>.</p>
        </footer>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'pricing',
    name: 'Pricing',
    group: 'Blocks',
    kind: 'block',
    description: 'Three plans with patterned headers, a monthly and yearly switch that changes the prices, and one plan picked out.',
    hasAccent: true,
    html: `<section class="dh-pricing">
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
</section>`,
    css: `.dh-pricing {
  --dh-pricing-tint: color-mix(in srgb, var(--dh-accent, #2563ff) 45%, transparent);
  --dh-pricing-line: color-mix(in srgb, var(--dh-accent, #2563ff) 55%, transparent);
  container-type: inline-size;
  padding: 56px 32px;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-size: 14px;
  line-height: 1.5;
}
.dh-pricing-head,
.dh-pricing-plans,
.dh-pricing-foot {
  max-width: 1040px;
  margin-left: auto;
  margin-right: auto;
}
.dh-pricing-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}
.dh-pricing h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
}
.dh-pricing-head p {
  margin: 6px 0 0;
  color: var(--dh-muted, #5c5c5c);
}

.dh-pricing-switch {
  display: flex;
  padding: 3px;
  border-radius: 10px;
  background: var(--dh-well, #ededeb);
  box-shadow: inset 0 0 0 1px var(--dh-edge, #d6d6d2);
}
.dh-pricing-switch button {
  height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}
.dh-pricing-switch button[aria-checked="true"] {
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  box-shadow: 0 0 0 1px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.12);
}
.dh-pricing-switch span {
  margin-left: 6px;
  color: color-mix(in srgb, var(--dh-accent, #2563ff) 70%, var(--dh-fg, #171717));
}
.dh-pricing-switch button:focus-visible,
.dh-pricing a:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}

.dh-pricing-plans {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 20px;
}
.dh-pricing article {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow: 0 0 0 1px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.06);
}

.dh-pricing-art {
  height: 96px;
  -webkit-mask-image: linear-gradient(#000 20%, transparent);
  mask-image: linear-gradient(#000 20%, transparent);
}
.dh-pricing-art--dots {
  background:
    radial-gradient(circle, var(--dh-pricing-line) 1px, transparent 1.5px) 0 0 / 13px 13px,
    radial-gradient(120% 140% at 0 0, var(--dh-pricing-tint), transparent 60%);
}
.dh-pricing-art--rings {
  background:
    repeating-radial-gradient(circle at 50% -40%, transparent 0 11px, var(--dh-pricing-line) 11px 12px),
    radial-gradient(70% 130% at 50% 0, var(--dh-pricing-tint), transparent 70%);
}
.dh-pricing-art--grid {
  background:
    linear-gradient(var(--dh-pricing-line) 1px, transparent 1px) 0 0 / 100% 16px,
    linear-gradient(90deg, var(--dh-pricing-line) 1px, transparent 1px) 0 0 / 16px 100%,
    radial-gradient(120% 140% at 100% 0, var(--dh-pricing-tint), transparent 60%);
  -webkit-mask-image: linear-gradient(200deg, #000 10%, transparent 60%);
  mask-image: linear-gradient(200deg, #000 10%, transparent 60%);
}
.dh-pricing-flag {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--dh-raised, #fff);
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 0 0 1px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.12);
}
.dh-pricing-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 4px 16px 16px;
}
.dh-pricing-title {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dh-pricing h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.dh-pricing-title svg {
  width: 14px;
  height: 14px;
  fill: color-mix(in srgb, var(--dh-accent, #2563ff) 75%, var(--dh-bg, #fff));
}
.dh-pricing-price {
  margin: 0 0 0 auto;
  color: var(--dh-muted, #5c5c5c);
  font-size: 15px;
  white-space: nowrap;
}
.dh-pricing-price b {
  color: var(--dh-fg, #171717);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.dh-pricing-body > p {
  margin: 6px 0 16px;
  color: var(--dh-muted, #5c5c5c);
}
.dh-pricing-body > a {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  margin-top: auto;
  border-radius: 9px;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font-weight: 500;
  text-decoration: none;
  box-shadow: 0 0 0 1px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.14);
}
.dh-pricing-body > a.dh-pricing-primary {
  background: linear-gradient(color-mix(in srgb, var(--dh-accent, #2563ff) 86%, #fff), var(--dh-accent, #2563ff));
  color: var(--dh-on-accent, #fff);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25), 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-pricing-foot {
  margin-top: 20px;
  margin-bottom: 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-pricing-foot a {
  color: var(--dh-fg, #171717);
  text-underline-offset: 3px;
}

@container (max-width: 720px) {
  .dh-pricing { padding: 40px 20px; }
  .dh-pricing-head { flex-direction: column; align-items: stretch; }
  .dh-pricing-switch button { flex: 1; height: 40px; }
  .dh-pricing-plans { grid-template-columns: 1fr; }
  .dh-pricing-body > a { height: 44px; }
}`,
    js: `document.querySelectorAll(".dh-pricing").forEach((pricing) => {
  const options = pricing.querySelectorAll(".dh-pricing-switch button");
  options.forEach((option) => {
    option.addEventListener("click", () => {
      const period = option.dataset.period;
      options.forEach((other) => other.setAttribute("aria-checked", String(other === option)));
      pricing.querySelectorAll("[data-monthly]").forEach((text) => {
        text.textContent = text.dataset[period];
      });
    });
  });
});`,
    react: `import { useState } from "react";
import "./pricing.css";

const plans = [
  { name: "Solo", art: "dots", monthly: "£4", yearly: "£40",
    about: "One workspace, unlimited notes and a week of history." },
  { name: "Team", art: "rings", monthly: "£8", yearly: "£80", popular: true,
    about: "Unlimited workspaces, shared decisions and a year of history." },
  { name: "Company", art: "grid", monthly: "£16", yearly: "£160",
    about: "Single sign-on, an audit log and history that never expires." },
];

export function Pricing() {
  const [period, setPeriod] = useState("yearly");

  return (
    <section className="dh-pricing">
      <header className="dh-pricing-head">
        <div>
          <h2>Plans</h2>
          <p>Move up when your team grows.</p>
        </div>
        <div className="dh-pricing-switch" role="radiogroup" aria-label="Billing period">
          <button type="button" role="radio" aria-checked={period === "monthly"} onClick={() => setPeriod("monthly")}>
            Monthly
          </button>
          <button type="button" role="radio" aria-checked={period === "yearly"} onClick={() => setPeriod("yearly")}>
            Yearly <span>2 months free</span>
          </button>
        </div>
      </header>
      <div className="dh-pricing-plans">
        {plans.map((plan) => (
          <article key={plan.name}>
            <div className={"dh-pricing-art dh-pricing-art--" + plan.art} aria-hidden="true" />
            {plan.popular && <span className="dh-pricing-flag">Popular</span>}
            <div className="dh-pricing-body">
              <div className="dh-pricing-title">
                <h3>{plan.name}</h3>
                <p className="dh-pricing-price">
                  <b>{plan[period]}</b> {period === "yearly" ? "a year" : "a month"}
                </p>
              </div>
              <p>{plan.about}</p>
              <a className={plan.popular ? "dh-pricing-primary" : undefined} href="#">
                Choose {plan.name}
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="dh-pricing-foot">
        More than 200 people? <a href="#">Talk to us about Enterprise</a>.
      </p>
    </section>
  );
}`,
  },
  {
    slug: 'feature-grid',
    name: 'Feature grid',
    group: 'Blocks',
    kind: 'block',
    description: 'A heading with six features in a three-column grid, each with a filled icon. Two columns, then one, as it narrows.',
    hasAccent: true,
    credit: { label: 'Icons by Reicon', href: 'https://reicon.dev' },
    html: `<section class="dh-features">
  <div class="dh-features-head">
    <h2>Everything a decision needs</h2>
    <p>Six small things that stop work being agreed twice.</p>
  </div>
  <div class="dh-features-grid">
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.7285 3.88396C17.1629 2.44407 19.2609 2.41383 20.4224 3.57981C21.586 4.74798 21.5547 6.85922 20.1194 8.30009L17.6956 10.7333C17.4033 11.0268 17.4042 11.5017 17.6976 11.794C17.9911 12.0863 18.466 12.0854 18.7583 11.7919L21.1821 9.35869C23.0934 7.43998 23.3334 4.37665 21.4851 2.5212C19.6346 0.663551 16.5781 0.905664 14.6658 2.82536L9.81817 7.69182C7.90688 9.61053 7.66692 12.6739 9.51519 14.5293C9.80751 14.8228 10.2824 14.8237 10.5758 14.5314C10.8693 14.2391 10.8702 13.7642 10.5779 13.4707C9.41425 12.3026 9.44559 10.1913 10.8809 8.75042L15.7285 3.88396Z" fill="currentColor"/><path d="M14.4851 9.47074C14.1928 9.17728 13.7179 9.17636 13.4244 9.46868C13.131 9.76101 13.1301 10.2359 13.4224 10.5293C14.586 11.6975 14.5547 13.8087 13.1194 15.2496L8.27178 20.1161C6.83745 21.556 4.73937 21.5863 3.57791 20.4203C2.41424 19.2521 2.44559 17.1408 3.88089 15.6999L6.30473 13.2667C6.59706 12.9732 6.59614 12.4984 6.30268 12.206C6.00922 11.9137 5.53434 11.9146 5.24202 12.2081L2.81818 14.6413C0.906876 16.5601 0.666916 19.6234 2.51519 21.4789C4.36567 23.3365 7.42221 23.0944 9.33449 21.1747L14.1821 16.3082C16.0934 14.3895 16.3334 11.3262 14.4851 9.47074Z" fill="currentColor"/></svg></i><h3>Linked tasks</h3><p>Every decision shows the tasks it created, and their status.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><g clip-path="url(#clip0_17007_12996)"> <path fill-rule="evenodd" clip-rule="evenodd" d="M0.25 12C0.25 5.51065 5.51065 0.25 12 0.25C18.4893 0.25 23.75 5.51065 23.75 12C23.75 18.4893 18.4893 23.75 12 23.75C5.51065 23.75 0.25 18.4893 0.25 12ZM12.75 6C12.75 5.58579 12.4142 5.25 12 5.25C11.5858 5.25 11.25 5.58579 11.25 6V12C11.25 12.2586 11.3832 12.4989 11.6025 12.636L15.6025 15.136C15.9538 15.3555 16.4165 15.2488 16.636 14.8975C16.8555 14.5462 16.7488 14.0835 16.3975 13.864L12.75 11.5843V6Z" fill="currentColor"/> </g> <defs> <clipPath id="clip0_17007_12996"> <rect width="24" height="24" fill="currentColor"/> </clipPath> </defs></svg></i><h3>Shared history</h3><p>See who changed what, and why, without asking in chat.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M21.7883 21.7883C22.0706 21.506 22.0706 21.0483 21.7883 20.7659L18.1224 17.1002C19.4884 15.5007 20.3133 13.425 20.3133 11.1566C20.3133 6.09956 16.2137 2 11.1566 2C6.09956 2 2 6.09956 2 11.1566C2 16.2137 6.09956 20.3133 11.1566 20.3133C13.4249 20.3133 15.5006 19.4885 17.1 18.1225L20.7659 21.7883C21.0483 22.0706 21.506 22.0706 21.7883 21.7883Z" fill="currentColor"/></svg></i><h3>Fast search</h3><p>Find a note by any word in it, in under a second.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.35179 20.2418C9.19288 21.311 10.5142 22 12 22C13.4858 22 14.8071 21.311 15.6482 20.2418C13.2264 20.57 10.7736 20.57 8.35179 20.2418Z" fill="currentColor"/><path d="M18.7491 9V9.7041C18.7491 10.5491 18.9903 11.3752 19.4422 12.0782L20.5496 13.8012C21.5612 15.3749 20.789 17.5139 19.0296 18.0116C14.4273 19.3134 9.57274 19.3134 4.97036 18.0116C3.21105 17.5139 2.43882 15.3749 3.45036 13.8012L4.5578 12.0782C5.00972 11.3752 5.25087 10.5491 5.25087 9.7041V9C5.25087 5.13401 8.27256 2 12 2C15.7274 2 18.7491 5.13401 18.7491 9Z" fill="currentColor"/></svg></i><h3>Quiet alerts</h3><p>One daily summary instead of a notification per edit.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16.2857 20C19.4416 20 22 17.4717 22 14.3529C22 11.8811 20.393 9.78024 18.1551 9.01498C17.8371 6.19371 15.4159 4 12.4762 4C9.32028 4 6.7619 6.52827 6.7619 9.64706C6.7619 10.3369 6.88706 10.9978 7.11616 11.6089C6.8475 11.5567 6.56983 11.5294 6.28571 11.5294C3.91878 11.5294 2 13.4256 2 15.7647C2 18.1038 3.91878 20 6.28571 20H16.2857Z" fill="currentColor"/></svg></i><h3>Works offline</h3><p>Write on the train. It syncs when you are back online.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.1506 6 18.8345 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839ZM12.25 10C12.25 9.58579 12.5858 9.25 13 9.25H18C18.4142 9.25 18.75 9.58579 18.75 10C18.75 10.4142 18.4142 10.75 18 10.75H13C12.5858 10.75 12.25 10.4142 12.25 10Z" fill="currentColor"/></svg></i><h3>Your data</h3><p>Export everything as plain files, whenever you like.</p></article>
  </div>
</section>`,
    css: `.dh-features {
  container-type: inline-size;
  padding: 72px 32px;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-size: 14px;
  line-height: 1.5;
}
.dh-features-head {
  max-width: 960px;
  margin: 0 auto;
}
.dh-features h2 {
  margin: 0;
  font-size: 36px;
  font-weight: 600;
  letter-spacing: -0.035em;
}
.dh-features-head p {
  margin: 8px 0 0;
  color: var(--dh-muted, #5c5c5c);
  font-size: 16px;
}
.dh-features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px 32px;
  max-width: 960px;
  margin: 48px auto 0;
}
.dh-features i {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--dh-accent, #2563ff);
  color: var(--dh-on-accent, #fff);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25), 0 1px 2px rgb(0 0 0 / 0.2);
}
.dh-features i svg {
  width: 18px;
  height: 18px;
}
.dh-features h3 {
  margin: 16px 0 0;
  font-size: 15px;
  font-weight: 500;
}
.dh-features article p {
  margin: 4px 0 0;
  color: var(--dh-muted, #5c5c5c);
}
@container (max-width: 760px) {
  .dh-features-grid { grid-template-columns: repeat(2, 1fr); }
}
@container (max-width: 480px) {
  .dh-features { padding: 48px 20px; }
  .dh-features h2 { font-size: 28px; }
  .dh-features-grid { grid-template-columns: 1fr; gap: 28px; margin-top: 32px; }
}`,
    react: `import "./feature-grid.css";

// Icons: Reicon, filled (reicon.dev, MIT licence).
const features = [
  {
    title: "Linked tasks",
    text: "Every decision shows the tasks it created, and their status.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M15.7285 3.88396C17.1629 2.44407 19.2609 2.41383 20.4224 3.57981C21.586 4.74798 21.5547 6.85922 20.1194 8.30009L17.6956 10.7333C17.4033 11.0268 17.4042 11.5017 17.6976 11.794C17.9911 12.0863 18.466 12.0854 18.7583 11.7919L21.1821 9.35869C23.0934 7.43998 23.3334 4.37665 21.4851 2.5212C19.6346 0.663551 16.5781 0.905664 14.6658 2.82536L9.81817 7.69182C7.90688 9.61053 7.66692 12.6739 9.51519 14.5293C9.80751 14.8228 10.2824 14.8237 10.5758 14.5314C10.8693 14.2391 10.8702 13.7642 10.5779 13.4707C9.41425 12.3026 9.44559 10.1913 10.8809 8.75042L15.7285 3.88396Z" fill="currentColor"/><path d="M14.4851 9.47074C14.1928 9.17728 13.7179 9.17636 13.4244 9.46868C13.131 9.76101 13.1301 10.2359 13.4224 10.5293C14.586 11.6975 14.5547 13.8087 13.1194 15.2496L8.27178 20.1161C6.83745 21.556 4.73937 21.5863 3.57791 20.4203C2.41424 19.2521 2.44559 17.1408 3.88089 15.6999L6.30473 13.2667C6.59706 12.9732 6.59614 12.4984 6.30268 12.206C6.00922 11.9137 5.53434 11.9146 5.24202 12.2081L2.81818 14.6413C0.906876 16.5601 0.666916 19.6234 2.51519 21.4789C4.36567 23.3365 7.42221 23.0944 9.33449 21.1747L14.1821 16.3082C16.0934 14.3895 16.3334 11.3262 14.4851 9.47074Z" fill="currentColor"/></svg>,
  },
  {
    title: "Shared history",
    text: "See who changed what, and why, without asking in chat.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><g clip-path="url(#clip0_17007_12996)"> <path fillRule="evenodd" clipRule="evenodd" d="M0.25 12C0.25 5.51065 5.51065 0.25 12 0.25C18.4893 0.25 23.75 5.51065 23.75 12C23.75 18.4893 18.4893 23.75 12 23.75C5.51065 23.75 0.25 18.4893 0.25 12ZM12.75 6C12.75 5.58579 12.4142 5.25 12 5.25C11.5858 5.25 11.25 5.58579 11.25 6V12C11.25 12.2586 11.3832 12.4989 11.6025 12.636L15.6025 15.136C15.9538 15.3555 16.4165 15.2488 16.636 14.8975C16.8555 14.5462 16.7488 14.0835 16.3975 13.864L12.75 11.5843V6Z" fill="currentColor"/> </g> <defs> <clipPath id="clip0_17007_12996"> <rect width="24" height="24" fill="currentColor"/> </clipPath> </defs></svg>,
  },
  {
    title: "Fast search",
    text: "Find a note by any word in it, in under a second.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fillRule="evenodd" clipRule="evenodd" d="M21.7883 21.7883C22.0706 21.506 22.0706 21.0483 21.7883 20.7659L18.1224 17.1002C19.4884 15.5007 20.3133 13.425 20.3133 11.1566C20.3133 6.09956 16.2137 2 11.1566 2C6.09956 2 2 6.09956 2 11.1566C2 16.2137 6.09956 20.3133 11.1566 20.3133C13.4249 20.3133 15.5006 19.4885 17.1 18.1225L20.7659 21.7883C21.0483 22.0706 21.506 22.0706 21.7883 21.7883Z" fill="currentColor"/></svg>,
  },
  {
    title: "Quiet alerts",
    text: "One daily summary instead of a notification per edit.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M8.35179 20.2418C9.19288 21.311 10.5142 22 12 22C13.4858 22 14.8071 21.311 15.6482 20.2418C13.2264 20.57 10.7736 20.57 8.35179 20.2418Z" fill="currentColor"/><path d="M18.7491 9V9.7041C18.7491 10.5491 18.9903 11.3752 19.4422 12.0782L20.5496 13.8012C21.5612 15.3749 20.789 17.5139 19.0296 18.0116C14.4273 19.3134 9.57274 19.3134 4.97036 18.0116C3.21105 17.5139 2.43882 15.3749 3.45036 13.8012L4.5578 12.0782C5.00972 11.3752 5.25087 10.5491 5.25087 9.7041V9C5.25087 5.13401 8.27256 2 12 2C15.7274 2 18.7491 5.13401 18.7491 9Z" fill="currentColor"/></svg>,
  },
  {
    title: "Works offline",
    text: "Write on the train. It syncs when you are back online.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M16.2857 20C19.4416 20 22 17.4717 22 14.3529C22 11.8811 20.393 9.78024 18.1551 9.01498C17.8371 6.19371 15.4159 4 12.4762 4C9.32028 4 6.7619 6.52827 6.7619 9.64706C6.7619 10.3369 6.88706 10.9978 7.11616 11.6089C6.8475 11.5567 6.56983 11.5294 6.28571 11.5294C3.91878 11.5294 2 13.4256 2 15.7647C2 18.1038 3.91878 20 6.28571 20H16.2857Z" fill="currentColor"/></svg>,
  },
  {
    title: "Your data",
    text: "Export everything as plain files, whenever you like.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fillRule="evenodd" clipRule="evenodd" d="M2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.1506 6 18.8345 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839ZM12.25 10C12.25 9.58579 12.5858 9.25 13 9.25H18C18.4142 9.25 18.75 9.58579 18.75 10C18.75 10.4142 18.4142 10.75 18 10.75H13C12.5858 10.75 12.25 10.4142 12.25 10Z" fill="currentColor"/></svg>,
  },
];

export function FeatureGrid() {
  return (
    <section className="dh-features">
      <div className="dh-features-head">
        <h2>Everything a decision needs</h2>
        <p>Six small things that stop work being agreed twice.</p>
      </div>
      <div className="dh-features-grid">
        {features.map((feature) => (
          <article key={feature.title}>
            <i>{feature.icon}</i>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'footer-glow',
    name: 'Footer with glow',
    group: 'Blocks',
    kind: 'block',
    description: 'A dark, rounded closing panel lit from below in your colour: a last pitch with an email field, the brand and three short columns of links.',
    hasAccent: true,
    html: `<footer class="dh-footer">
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
</footer>`,
    css: `.dh-footer {
  container-type: inline-size;
  padding: 16px;
  background: var(--dh-bg, #fff);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dh-footer-panel {
  --glow: var(--dh-accent, #2563ff);
  padding: 0 48px;
  overflow: hidden;
  border-radius: 20px;
  background:
    radial-gradient(70% 90% at 50% 135%, color-mix(in srgb, var(--glow) 80%, transparent), transparent 70%),
    #0c0c0e;
  color: #fff;
}
.dh-footer a {
  color: inherit;
  text-decoration: none;
}
.dh-footer :is(h2, h3, p) {
  margin: 0;
}

.dh-footer-pitch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 48px 0;
}
.dh-footer h2 {
  font-size: 28px;
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.dh-footer form {
  display: flex;
  flex: none;
  width: 320px;
  padding: 4px;
  border-radius: 10px;
  background: rgb(255 255 255 / 0.08);
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-footer form:focus-within {
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.4);
}
.dh-footer input {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 8px 0 10px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  outline: none;
}
.dh-footer input::placeholder {
  color: rgb(255 255 255 / 0.45);
}
.dh-footer button {
  flex: none;
  height: 30px;
  padding: 0 12px;
  border: 0;
  border-radius: 7px;
  background: #fff;
  color: #111;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-footer button:active {
  transform: scale(0.96);
}
.dh-footer :is(a, button):focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.dh-footer-grid {
  display: grid;
  grid-template-columns: 1fr repeat(3, 150px);
  gap: 24px;
  padding: 40px 0 56px;
  border-top: 1px solid rgb(255 255 255 / 0.08);
}
.dh-footer-grid > div {
  display: grid;
  align-content: start;
  gap: 8px;
}
.dh-footer h3 {
  margin-bottom: 4px;
  color: rgb(255 255 255 / 0.45);
  font-size: 12px;
  font-weight: 400;
}
.dh-footer-grid a,
.dh-footer-base a {
  width: fit-content;
  color: rgb(255 255 255 / 0.8);
  transition: color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-footer-brand svg {
  display: block;
  width: auto;
  height: 20px;
  margin-bottom: 6px;
}
.dh-footer-brand p {
  max-width: 230px;
  color: rgb(255 255 255 / 0.55);
}
.dh-footer-base {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 28px;
  color: rgb(255 255 255 / 0.5);
  font-size: 12px;
}
.dh-footer-base small {
  font-size: inherit;
}
.dh-footer-base nav {
  display: flex;
  gap: 20px;
}
@media (hover: hover) {
  .dh-footer-grid a:hover,
  .dh-footer-base a:hover {
    color: #fff;
  }
}

@container (max-width: 760px) {
  .dh-footer-panel { padding: 0 20px; }
  .dh-footer-pitch { flex-direction: column; align-items: stretch; gap: 20px; padding: 36px 0; }
  .dh-footer form { width: auto; }
  .dh-footer-grid { grid-template-columns: 1fr 1fr 1fr; padding: 32px 0 40px; }
  .dh-footer-brand { grid-column: 1 / -1; margin-bottom: 8px; }
  .dh-footer input, .dh-footer button { height: 40px; }
  .dh-footer input { font-size: 16px; }
}`,
    react: `import "./footer-glow.css";

const columns = [
  { title: "Product", links: ["Overview", "Timeline", "Reports", "Changelog"] },
  { title: "Company", links: ["About", "Customers", "Careers", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security"] },
];

function Logo() {
  return (
    <svg aria-hidden viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg>
  );
}

export function FooterGlow({ onSubmit }) {
  return (
    <footer className="dh-footer">
      <div className="dh-footer-panel">
        <div className="dh-footer-pitch">
          <h2>Start your next project on time.</h2>
          <form onSubmit={onSubmit}>
            <input type="email" name="email" placeholder="Email address" aria-label="Email address" required />
            <button type="submit">Get started</button>
          </form>
        </div>
        <div className="dh-footer-grid">
          <div className="dh-footer-brand">
            <a href="/" aria-label="Sutrix"><Logo /></a>
            <p>Planning for teams that build things meant to last.</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <a key={link} href="#">{link}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="dh-footer-base">
          <small>© 2026 Sutrix Inc.</small>
          <nav aria-label="Social">
            <a href="#">X</a>
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}`,
  },
  {
    slug: 'email-dither',
    name: 'Dithered sign-in email',
    group: 'Emails',
    kind: 'block',
    fit: 480,
    description: 'The sign-in email this site sends: a dithered blue header, one button and a short note.',
    hasAccent: false,
    html: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
        <tr>
          <td height="96" valign="top" bgcolor="#1647d6" background="/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(/emails/dither-header.png) center top / 100% 96px no-repeat;">
            <img src="/emails/logo-white.png" width="114" height="20" alt="Sutrix" style="display:block;border:0;" />
          </td>
        </tr>
        <tr>
          <td style="padding:12px 24px 24px;">
            <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">Sign in to Sutrix</h1>
            <p style="margin:0 0 20px;font-size:13px;line-height:20px;color:#5c5c5c;">Use the button below to sign in. It works once and expires in 15 minutes.</p>
            <a href="https://example.com/sign-in?token=abc123" style="display:inline-block;padding:7px 14px;border:1px solid #1647d6;border-radius:7px;background:#2563ff;color:#ffffff;font-size:13px;line-height:18px;font-weight:500;letter-spacing:-0.01em;text-decoration:none;">Sign in to Sutrix</a>
            <p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #e3e3e0;font-size:12px;line-height:18px;color:#8a8a8a;">If you did not ask for this, you can ignore this email.</p>
          </td>
        </tr>
      </table>
      <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Sutrix · 100 Example Street, Springfield</p>
    </td>
  </tr>
</table>`,
    htmlFile: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>Your sign-in link</title>
  </head>
  <body style="margin:0;padding:0;background:#ffffff;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
            <tr>
              <td height="96" valign="top" bgcolor="#1647d6" background="https://designs.here/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(https://designs.here/emails/dither-header.png) center top / 100% 96px no-repeat;">
                <img src="https://designs.here/emails/logo-white.png" width="114" height="20" alt="Sutrix" style="display:block;border:0;" />
              </td>
            </tr>
            <tr>
              <td style="padding:12px 24px 24px;">
                <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">Sign in to Sutrix</h1>
                <p style="margin:0 0 20px;font-size:13px;line-height:20px;color:#5c5c5c;">Use the button below to sign in. It works once and expires in 15 minutes.</p>
                <a href="https://example.com/sign-in?token=abc123" style="display:inline-block;padding:7px 14px;border:1px solid #1647d6;border-radius:7px;background:#2563ff;color:#ffffff;font-size:13px;line-height:18px;font-weight:500;letter-spacing:-0.01em;text-decoration:none;">Sign in to Sutrix</a>
                <p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #e3e3e0;font-size:12px;line-height:18px;color:#8a8a8a;">If you did not ask for this, you can ignore this email.</p>
              </td>
            </tr>
          </table>
          <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Sutrix · 100 Example Street, Springfield</p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    css: '',
    react: `import { Body, Button, Container, Head, Heading, Html, Img, Preview, Section, Text } from "@react-email/components";

const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const images = "https://designs.here/emails";

export function DitherSignInEmail({ link = "https://example.com/sign-in?token=abc123", minutes = 15 }) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{"Your sign-in link. It expires in " + minutes + " minutes."}</Preview>
      <Body style={{ margin: 0, padding: "32px 16px", background: "#ffffff", fontFamily: font }}>
        <Container style={{ width: "100%", maxWidth: 400, border: "1px solid #e3e3e0", borderRadius: 10, overflow: "hidden", background: "#ffffff" }}>
          <Section style={{ height: 96, background: "#1647d6 url(" + images + "/dither-header.png) center top / 100% 96px no-repeat" }}>
            <Img src={images + "/logo-white.png"} width={114} height={20} alt="Sutrix" style={{ display: "block", margin: "20px 24px 56px" }} />
          </Section>
          <Section style={{ padding: "12px 24px 24px" }}>
            <Heading style={{ margin: "0 0 4px", fontSize: 16, lineHeight: "24px", fontWeight: 500, letterSpacing: "-0.02em", color: "#171717" }}>
              Sign in to Sutrix
            </Heading>
            <Text style={{ margin: "0 0 20px", fontSize: 13, lineHeight: "20px", color: "#5c5c5c" }}>
              Use the button below to sign in. It works once and expires in {minutes} minutes.
            </Text>
            <Button href={link} style={{ padding: "7px 14px", border: "1px solid #1647d6", borderRadius: 7, background: "#2563ff", color: "#ffffff", fontSize: 13, lineHeight: "18px", fontWeight: 500, letterSpacing: "-0.01em", textDecoration: "none" }}>
              Sign in to Sutrix
            </Button>
            <Text style={{ margin: "20px 0 0", paddingTop: 16, borderTop: "1px solid #e3e3e0", fontSize: 12, lineHeight: "18px", color: "#8a8a8a" }}>
              If you did not ask for this, you can ignore this email.
            </Text>
          </Section>
        </Container>
        <Text style={{ margin: "16px 0 0", fontSize: 11, lineHeight: "16px", color: "#8a8a8a", textAlign: "center", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
          Sutrix · 100 Example Street, Springfield
        </Text>
      </Body>
    </Html>
  );
}

export default DitherSignInEmail;`,
  },
  {
    slug: 'googly-eyes-button',
    name: 'Googly eyes button',
    group: 'Actions',
    description: 'Black pill with two white eye circles and pupils that track the cursor and blink on click.',
    hasAccent: false,
    html: `<button class="sx-eyes-btn" type="button"><span>Get in touch</span><span class="sx-eyes" aria-hidden="true"><i class="sx-eye"><i class="sx-pupil"></i></i><i class="sx-eye"><i class="sx-pupil"></i></i></span></button>`,
    css: `.sx-eyes-btn{display:inline-flex;align-items:center;gap:36px;height:54px;padding:0 10px 0 26px;border:0;border-radius:999px;background:#000;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 28px -10px rgba(0,0,0,.45);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.sx-eyes-btn:hover{transform:translateY(-2px)}.sx-eyes-btn:active{transform:scale(.97)}
.sx-eyes-btn:focus-visible{outline:2px solid #6b5bd6;outline-offset:3px}
.sx-eyes{display:flex;gap:4px}
.sx-eye{width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;transition:transform .12s ease-out}
.sx-pupil{width:14px;height:14px;border-radius:50%;background:#000;transition:transform .08s linear}
.sx-eyes-btn.blink .sx-eye{transform:scaleY(.08)}`,
    js: `(() => {
  const btns = document.querySelectorAll('.sx-eyes-btn');
  if (!btns.length) return;
  addEventListener('pointermove', (e) => {
    btns.forEach((b) => {
      b.querySelectorAll('.sx-eye').forEach((el) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const m = Math.min(7, d / 12);
        const p = el.firstElementChild;
        if (p) p.style.transform = 'translate(' + (dx / d) * m + 'px,' + (dy / d) * m + 'px)';
      });
    });
  });
  btns.forEach((b) => {
    if (b.dataset.bound) return;
    b.dataset.bound = '1';
    b.addEventListener('click', () => {
      b.classList.add('blink');
      setTimeout(() => b.classList.remove('blink'), 140);
    });
  });
})();`,
    react: `import { useEffect, useRef, useState } from "react";
import "./googly-eyes-button.css";

export function GooglyEyesButton({ children = "Get in touch", ...props }) {
  const [blink, setBlink] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    const onMove = (e) => {
      root.current?.querySelectorAll(".sx-eye").forEach((el) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const m = Math.min(7, d / 12);
        el.firstElementChild.style.transform = \`translate(\${(dx / d) * m}px,\${(dy / d) * m}px)\`;
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <button
      ref={root}
      className={\`sx-eyes-btn\${blink ? " blink" : ""}\`}
      type="button"
      onClick={() => { setBlink(true); setTimeout(() => setBlink(false), 140); }}
      {...props}
    >
      <span>{children}</span>
      <span className="sx-eyes" aria-hidden="true">
        <i className="sx-eye"><i className="sx-pupil" /></i>
        <i className="sx-eye"><i className="sx-pupil" /></i>
      </span>
    </button>
  );
}`,
  },
  {
    slug: 'gloss-button',
    name: 'Gloss button',
    group: 'Actions',
    description: 'Lavender-to-peach pill with a glossy top highlight and cursor-tracking radial glow.',
    hasAccent: false,
    html: `<button class="sx-gloss" type="button"><span>Gloss label</span></button>`,
    css: `.sx-gloss{--mx:50%;--my:50%;position:relative;height:54px;padding:0 40px;border:0;border-radius:999px;overflow:hidden;cursor:pointer;font:600 15px system-ui,sans-serif;color:#5b4f69;background:linear-gradient(115deg,#cdbfe3 0%,#e4d1d9 55%,#f1d9bf 100%);box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 -6px 12px rgba(120,90,140,.18),0 12px 26px -10px rgba(110,80,130,.45);transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
.sx-gloss::before{content:"";position:absolute;inset:0;background:radial-gradient(120px 80px at var(--mx) var(--my),rgba(255,255,255,.75),transparent 70%);opacity:0;transition:opacity .3s}
.sx-gloss::after{content:"";position:absolute;left:8%;right:8%;top:3px;height:42%;border-radius:999px;background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,0))}
.sx-gloss:hover{transform:translateY(-2px)}.sx-gloss:hover::before{opacity:1}.sx-gloss:active{transform:scale(.97)}
.sx-gloss span{position:relative;z-index:1}
.sx-gloss:focus-visible{outline:2px solid #6b5bd6;outline-offset:3px}`,
    js: `document.querySelectorAll('.sx-gloss').forEach((b) => {
  if (b.dataset.bound) return;
  b.dataset.bound = '1';
  b.addEventListener('pointermove', (e) => {
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', e.clientX - r.left + 'px');
    b.style.setProperty('--my', e.clientY - r.top + 'px');
  });
});`,
    react: `import "./gloss-button.css";

export function GlossButton({ children = "Gloss label", ...props }) {
  return (
    <button
      className="sx-gloss"
      type="button"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", \`\${e.clientX - r.left}px\`);
        e.currentTarget.style.setProperty("--my", \`\${e.clientY - r.top}px\`);
      }}
      {...props}
    >
      <span>{children}</span>
    </button>
  );
}`,
  },
  {
    slug: 'neumorphic-download-button',
    name: 'Neumorphic download button',
    group: 'Actions',
    description: 'Soft off-white pill with dual shadows and an animated 1.8s circular download progress ring.',
    hasAccent: false,
    html: `<button class="sx-nm" type="button"><span class="sx-nm-ico"><svg class="sx-nm-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21"/></svg><svg class="sx-nm-icon" viewBox="0 0 24 24"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/></svg></span><span class="sx-nm-text">Download</span></button>`,
    css: `.sx-nm{--p:0;position:relative;display:inline-flex;align-items:center;gap:16px;height:60px;padding:0 30px 0 10px;border:0;border-radius:999px;background:#efefea;color:#2a2a2a;font:500 15px system-ui,sans-serif;cursor:pointer;box-shadow:-7px -7px 16px rgba(255,255,255,.95),8px 8px 18px rgba(0,0,0,.13);transition:box-shadow .25s,transform .25s}
.sx-nm:hover{transform:translateY(-1px)}
.sx-nm:active,.sx-nm.busy{box-shadow:inset -4px -4px 10px rgba(255,255,255,.9),inset 5px 5px 12px rgba(0,0,0,.13)}
.sx-nm-ico{position:relative;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#efefea;box-shadow:inset 2px 2px 5px rgba(0,0,0,.1),inset -2px -2px 5px #fff}
.sx-nm-ico svg{width:18px;height:18px;stroke:#7a7a75;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sx-nm-ring{position:absolute;inset:-2px;width:44px;height:44px;transform:rotate(-90deg)}.sx-nm-ring circle{fill:none;stroke:#6b8f71;stroke-width:3;stroke-linecap:round;stroke-dasharray:132;stroke-dashoffset:calc(132 - 132*var(--p))}
.sx-nm.done .sx-nm-ico svg{stroke:#4f7a57}
.sx-nm:focus-visible{outline:2px solid #6b5bd6;outline-offset:4px}`,
    js: `document.querySelectorAll('.sx-nm').forEach((b) => {
  if (b.dataset.bound) return;
  b.dataset.bound = '1';
  const t = b.querySelector('.sx-nm-text');
  const i = b.querySelector('.sx-nm-icon');
  let on = false;
  b.addEventListener('click', () => {
    if (on || !t || !i) return;
    on = true;
    b.classList.add('busy');
    t.textContent = 'Downloading';
    const s = performance.now();
    (function f(n) {
      const p = Math.min(1, (n - s) / 1800);
      b.style.setProperty('--p', String(p));
      if (p < 1) return requestAnimationFrame(f);
      b.classList.replace('busy', 'done');
      t.textContent = 'Saved';
      i.innerHTML = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';
      setTimeout(() => {
        b.classList.remove('done');
        b.style.setProperty('--p', '0');
        t.textContent = 'Download';
        i.innerHTML = '<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/>';
        on = false;
      }, 1600);
    })(s);
  });
});`,
    react: `import { useState } from "react";
import "./neumorphic-download-button.css";

export function NeumorphicDownloadButton({ label = "Download", ...props }) {
  const [state, setState] = useState("idle");
  const [p, setP] = useState(0);
  const start = () => {
    if (state !== "idle") return;
    setState("busy");
    const s = performance.now();
    const step = (n) => {
      const next = Math.min(1, (n - s) / 1800);
      setP(next);
      if (next < 1) requestAnimationFrame(step);
      else {
        setState("done");
        setTimeout(() => { setState("idle"); setP(0); }, 1600);
      }
    };
    requestAnimationFrame(step);
  };
  return (
    <button className={\`sx-nm \${state !== "idle" ? state : ""}\`} style={{ "--p": p }} type="button" onClick={start} {...props}>
      <span className="sx-nm-ico">
        <svg className="sx-nm-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21" /></svg>
        <svg className="sx-nm-icon" viewBox="0 0 24 24">
          <path d={state === "done" ? "M5 12.5l4.5 4.5L19 7.5" : "M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"} />
        </svg>
      </span>
      <span className="sx-nm-text">{state === "busy" ? "Downloading" : state === "done" ? "Saved" : label}</span>
    </button>
  );
}`,
  },
  {
    slug: 'chrome-border-button',
    name: 'Chrome border button',
    group: 'Actions',
    description: 'White pill with a rotating 2px conic-gradient metallic border that speeds up on hover.',
    hasAccent: false,
    html: `<button class="sx-chrome" type="button">Chrome label</button>`,
    css: `@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
.sx-chrome{--a:0deg;position:relative;height:54px;padding:0 38px;border:2px solid transparent;border-radius:999px;font:600 15px system-ui,sans-serif;color:#222;cursor:pointer;background:linear-gradient(#fffefb,#fffefb) padding-box,conic-gradient(from var(--a),#2b2b2b,#d9d9d9,#fff,#8e8e8e,#e04a6f,#f5b04a,#7aa7ff,#2b2b2b) border-box;animation:sx-spin 5s linear infinite;box-shadow:0 14px 28px -12px rgba(0,0,0,.35);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
@keyframes sx-spin{to{--a:360deg}}
.sx-chrome:hover{animation-duration:1.8s;transform:translateY(-2px)}.sx-chrome:active{transform:scale(.97)}
.sx-chrome:focus-visible{outline:2px solid #6b5bd6;outline-offset:4px}`,
    react: `import "./chrome-border-button.css";

export function ChromeBorderButton({ children = "Chrome label", ...props }) {
  return <button className="sx-chrome" type="button" {...props}>{children}</button>;
}`,
  },
  {
    slug: 'shimmer-button',
    name: 'Shimmer button',
    group: 'Actions',
    description: 'Near-black pill with a skewed light sweep crossing every 2.8s; hover doubles the speed.',
    hasAccent: false,
    html: `<button class="sx-shimmer" type="button"><span>Shimmer label</span></button>`,
    css: `.sx-shimmer{position:relative;overflow:hidden;height:54px;padding:0 40px;border:1px solid rgba(255,255,255,.12);border-radius:999px;background:#101114;color:#e9ecff;font:600 15px system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 30px -12px rgba(16,17,20,.6);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.sx-shimmer::before{content:"";position:absolute;top:0;bottom:0;width:60%;left:-70%;background:linear-gradient(100deg,transparent,rgba(190,205,255,.55),transparent);transform:skewX(-18deg);animation:sx-sweep 2.8s ease-in-out infinite}
@keyframes sx-sweep{0%{left:-70%}60%,100%{left:130%}}
.sx-shimmer:hover{transform:translateY(-2px)}.sx-shimmer:hover::before{animation-duration:1.4s}.sx-shimmer:active{transform:scale(.97)}
.sx-shimmer span{position:relative}
.sx-shimmer:focus-visible{outline:2px solid #8aa0ff;outline-offset:4px}`,
    react: `import "./shimmer-button.css";

export function ShimmerButton({ children = "Shimmer label", ...props }) {
  return <button className="sx-shimmer" type="button" {...props}><span>{children}</span></button>;
}`,
  },
];

// Pro designs are kept in src/private, which the public repository leaves out.
// The animated backgrounds have a file of their own (backgrounds.ts).
const proFiles = import.meta.glob('../private/pro-designs.ts', { eager: true }) as Record<string, { proDesigns: Design[] }>;
export const designs: Design[] = [...freeDesigns, ...standaloneDesigns, ...backgrounds, ...(Object.values(proFiles)[0]?.proDesigns ?? [])];


/** The free designs, split into small pieces and full-width blocks. Pro designs are in neither. */
export const pieces = designs.filter((design) => !design.pro && design.kind !== 'block');
export const blocks = designs.filter((design) => !design.pro && design.kind === 'block');

export const getDesign = (slug: string) => designs.find((design) => design.slug === slug);

/** All design CSS in one string, for pages that preview several designs. */
export const allDesignCss = designs.map((design) => design.css).join('\n');

/** The CSS and behaviour of just the designs named, and of the designs they are built with.
 *  For pages that preview only a few, so they do not carry every design's code. */
/** Each design's behaviour runs in its own block, so a top-level let/const/class in one
 *  design can never clash with another's ("Identifier ... has already been declared"),
 *  and an error in one design cannot stop the others from running. */
const wrapJs = (design: Design) =>
  `try {
${design.js}
} catch (error) {
  console.error("[design ${design.slug}]", error);
}`;

/** The CSS and behaviour of just the designs named, and of the designs they are built with.
 *  For pages that preview only a few, so they do not carry every design's code. */
export function codeFor(slugs: string[]) {
  const wanted = new Set<string>();
  const add = (slug: string) => {
    const design = getDesign(slug);
    if (!design || wanted.has(slug)) return;
    wanted.add(slug);
    design.uses?.forEach(add);
  };
  slugs.forEach(add);
  const chosen = designs.filter((design) => wanted.has(design.slug));
  return {
    css: chosen.map((design) => design.css).join('\n'),
    js: chosen
      .filter((design) => design.js)
      .map(wrapJs)
      .join('\n'),
  };
}

/** All design behaviour in one string. Each snippet is safe to run when its design is absent. */
export const allDesignJs = designs
  .filter((design) => design.js)
  .map(wrapJs)
  .join('\n');