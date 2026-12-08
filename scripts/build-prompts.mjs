import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
const { designs } = await vite.ssrLoadModule('/src/data/designs.ts');
const { stepsFor } = await vite.ssrLoadModule('/src/data/handoff.ts');
await vite.close();

const outDir = join(root, 'public', 'prompts');
mkdirSync(outDir, { recursive: true });

const glowcapSrc = join(root, 'content', 'prompts', 'glowcap.md');
if (existsSync(glowcapSrc)) {
  copyFileSync(glowcapSrc, join(outDir, 'glowcap.md'));
}

const HEAVY_LINE_LIMIT = 120;

function extractSvgs(html, react) {
  const combined = `${html}\n${react}`;
  const matches = combined.match(/<svg[\s\S]*?<\/svg>/gi) ?? [];
  return [...new Set(matches)].filter((s) => Buffer.byteLength(s, 'utf8') <= 8192);
}

function extractKeyframes(css) {
  const blocks = [];
  const re = /@keyframes\s+[^{]+\{[\s\S]*?\n\}/g;
  let m;
  while ((m = re.exec(css))) blocks.push(m[0]);
  return blocks.join('\n\n');
}

function extractAssets(design) {
  const source = `${design.html}\n${design.css}\n${design.react}`;
  return [...new Set(source.match(/\/(?:blocks|emails|media)\/[\w./-]+\.(?:png|jpe?g|svg|webp|mp4|webm)/g) ?? [])];
}

let count = 0;
for (const design of designs) {
  const cssLines = design.css.split('\n').length;
  const isHeavyCss = cssLines > HEAVY_LINE_LIMIT;
  const isBackground = design.group === 'Backgrounds';
  const keyframes = extractKeyframes(design.css);
  const svgs = extractSvgs(design.html, design.react);
  const assets = extractAssets(design);
  const steps = stepsFor({ ...design, pro: false }, 'https://sutrix.dev');

  const lines = [
    `# ${design.name}`,
    '',
    `## 1. Goal and visual summary`,
    `${design.description} Category: ${design.group} (${design.kind === 'block' ? 'full-width block' : 'compact component'}).`,
    '',
    `## 2. Stack and pinned versions`,
    `- React: 19.x or plain HTML/CSS`,
    `- Styling: Vanilla CSS with scoped \`--dh-*\` / \`--c-*\` CSS variables (no Tailwind or UI kit required)`,
    design.group === 'Emails' ? `- Email React package: \`@react-email/components\`` : `- Dependencies: none`,
    '',
    `## 3. Design tokens (verbatim)`,
    '```css',
    `--c-surface: #ffffff; /* dark stage: white component; light stage: #101114 */`,
    `--c-ink: #0b0c10;     /* dark stage: dark ink; light stage: #ffffff */`,
    `--c-line: rgba(11, 12, 16, 0.14);`,
    `--dh-accent: #7dffb2;`,
    '```',
    '',
    `## 4. Typography`,
    `- UI font: \`Inter Tight\`, system-ui, sans-serif (weights 400, 500, 600, 700)`,
    `- Sizing: \`em\`-based scaling relative to container \`font-size\``,
    '',
    `## 5. Structure`,
    '```html',
    design.html.trim(),
    '```',
    '',
    `## 6. Styles and motion`,
    isHeavyCss || isBackground
      ? `Heavy stylesheet/shader (${cssLines} lines). Implement the layout, palette, and motion algorithm matching the preview.${keyframes ? `\n\nKeyframes (verbatim):\n\`\`\`css\n${keyframes}\n\`\`\`` : ''}`
      : `\`\`\`css\n${design.css.trim()}\n\`\`\``,
    '',
    `## 7. SVGs and icons (verbatim)`,
    svgs.length ? svgs.map((s) => `\`\`\`html\n${s}\n\`\`\``).join('\n\n') : `None.`,
    '',
    `## 8. Assets`,
    assets.length ? assets.map((a) => `- \`${a}\``).join('\n') : `None.`,
    '',
    `## 9. Light and dark variables`,
    `- \`[data-stage-theme="dark"]\`: \`--stage-bg: #0b0c10; --c-surface: #ffffff; --c-ink: #0b0c10;\``,
    `- \`[data-stage-theme="light"]\`: \`--stage-bg: #f4f3ee; --c-surface: #101114; --c-ink: #ffffff;\``,
    '',
    `## 10. Responsive rules`,
    design.kind === 'block'
      ? `Container-query / fluid layout targeting ${design.fit ?? 1200}px desktop down to 390px mobile.`
      : `Scales cleanly across desktop (1280px), tablet (820px), and mobile (390px).`,
    '',
    `## 11. Accessibility and reduced motion`,
    `- Preserve semantic landmarks, \`aria-*\` attributes, and visible \`:focus-visible\` outlines.`,
    `- Honor \`@media (prefers-reduced-motion: reduce)\` by disabling continuous motion.`,
    '',
    `## 12. Acceptance checklist`,
    ...steps.map((s) => `- ${s}`),
    `- Contrast >= 4.5:1 in both dark and light stage modes.`,
    '',
    `## 13. Do not`,
    `- Do not add extra UI libraries or CSS frameworks.`,
    `- Do not alter class names or invent unverified asset URLs.`,
    '',
  ];

  writeFileSync(join(outDir, `${design.slug}.md`), lines.join('\n'), 'utf8');
  count += 1;
}

console.log(`build:prompts — generated ${count} prompt files in public/prompts/`);
