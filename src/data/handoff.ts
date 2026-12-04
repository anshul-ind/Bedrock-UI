// What someone takes away from a design: its files in each format, and the steps
// an AI coding agent should follow to put it into a project. The design page, its
// "Copy to agent" button and the catalogue the MCP reads all use this, so they agree.
import { designs, type Design } from './designs';

export interface CodeFile {
  name: string;
  lang: 'jsx' | 'css' | 'html' | 'js';
  code: string;
}

/** The files shown under each code tab. A Pro design has none here: members get them from the API. */
export function filesFor(design: Design): { react: CodeFile[]; html: CodeFile[] } {
  if (design.pro) return { react: [], html: [] };
  // CSS of any other designs this one is built with (a block that uses the Button, say).
  const used: CodeFile[] = (design.uses ?? [])
    .map((slug) => designs.find((item) => item.slug === slug))
    .filter((item) => item !== undefined)
    .map((item) => ({ name: `${item.slug}.css`, lang: 'css', code: item.css }));
  const css: CodeFile[] = design.css ? [{ name: `${design.slug}.css`, lang: 'css', code: design.css }] : [];
  return {
    react: [{ name: `${design.slug}.jsx`, lang: 'jsx', code: design.react }, ...css, ...used],
    html: [
      design.htmlFile
        ? { name: `${design.slug}.html`, lang: 'html', code: design.htmlFile }
        : { name: 'index.html', lang: 'html', code: design.html },
      ...css,
      ...used,
      ...(design.js ? [{ name: `${design.slug}.js`, lang: 'js' as const, code: design.js }] : []),
    ],
  };
}

/** The steps particular to this design, for an agent adding it to a project. */
export function stepsFor(design: Design, origin: string): string[] {
  const source = design.html + design.css + design.react;
  const images = [...new Set(source.match(/\/(?:blocks|emails)\/[\w.-]+\.(?:png|jpe?g|svg|webp)/g) ?? [])];
  const isEmail = design.group === 'Emails';
  const isBlock = design.kind === 'block';
  return [
    isEmail
      ? 'This is an email template. Use it as the body of the email this project sends; keep the tables and inline styles exactly as they are, because mail apps need them.'
      : "Create each file below with the name shown, beside the project's other components and styles, and fix the import paths to match.",
    isEmail
      ? 'The React version needs the @react-email/components package. The HTML version needs nothing.'
      : 'Add no libraries. The code is complete as given.',
    !isEmail && source.includes('--dh-')
      ? "Keep the class names and the CSS as they are. Colours come from CSS variables that each have a fallback (--dh-accent, --dh-on-accent, --dh-fg, --dh-bg, --dh-muted, --dh-faint, --dh-well, --dh-raised, --dh-edge). To match this project, set those variables on a parent element to the project's own colours instead of editing the CSS."
      : !isEmail && 'Keep the class names and the CSS as they are, so the design looks as it does in the Sutrix UI library.',
    !isBlock && 'Sizes are in em, so it scales with the font-size of whatever contains it.',
    design.js && !design.pro && 'The script wires up the behaviour. Load it after the markup is on the page. The React version has the same behaviour built in.',
    images.length > 0 &&
      `It uses ${images.length === 1 ? 'an image that is' : 'images that are'} not part of the code. Download ${images.length === 1 ? 'it' : 'each one'} into this project and update the path: ${images.map((path) => origin + path).join(', ')}`,
    (isBlock || isEmail) && "The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.",
    design.credit && `Credit: ${design.credit.label} (${design.credit.href}).`,
    'When it is in, show me where you put the files.',
  ].filter((step): step is string => Boolean(step));
}
