import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const publicDir = join(root, 'public');

function exactCaseExists(relWebPath) {
  const clean = relWebPath.split('#')[0].split('?')[0].replace(/^\//, '');
  if (!clean) return true;
  const parts = clean.split('/');
  let cur = publicDir;
  for (const part of parts) {
    if (!existsSync(cur)) return false;
    const entries = readdirSync(cur);
    if (!entries.includes(part)) return false;
    cur = join(cur, part);
  }
  return true;
}

const designsText = readFileSync(join(root, 'src/data/designs.ts'), 'utf8');
const refs = new Set([
  ...[...designsText.matchAll(/\/(?:blocks|emails|media)\/[\w./-]+\.(?:png|jpe?g|svg|webp|mp4|webm)/g)].map((m) => m[0]),
]);

const missing = [];
for (const ref of refs) {
  if (!exactCaseExists(ref)) missing.push(ref);
}

console.log(`check-assets — ${refs.size} design asset URLs checked, ${missing.length} missing`);
if (missing.length > 0) {
  console.error('Missing or case-mismatched assets:', missing);
  process.exit(1);
}
