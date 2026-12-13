import fs from 'node:fs';
import path from 'node:path';

const sourcePath = 'C:/Users/amenses-innovation/.codex/attachments/f8ad5f56-8a68-4cc8-9c66-b3160ed7b94f/Pasted text.txt';
const source = fs.readFileSync(sourcePath, 'utf8');
const slugs = ['kinetic-reel', 'split-reveal', 'word-by-word', 'scramble', 'velocity-marquee', 'pill-trail', 'halftone-dot'];
const target = path.join(process.cwd(), 'public', 'previews');
fs.mkdirSync(target, { recursive: true });

for (const slug of slugs) {
  const heading = `### ${slug}.html`;
  const start = source.indexOf(heading);
  if (start < 0) throw new Error(`Missing supplied HTML: ${slug}`);
  const fence = source.indexOf('```html', start);
  const bodyStart = source.indexOf('\n', fence) + 1;
  const end = source.indexOf('\n```', bodyStart);
  if (fence < 0 || end < 0) throw new Error(`Incomplete supplied HTML: ${slug}`);
  fs.writeFileSync(path.join(target, `${slug}.html`), source.slice(bodyStart, end) + '\n');
}
