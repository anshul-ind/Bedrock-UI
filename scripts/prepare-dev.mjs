import { rmSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

for (const relative of ['.astro', 'node_modules/.vite']) {
  const path = resolve(root, relative);
  if (existsSync(path)) rmSync(path, { recursive: true, force: true });
}

console.log('Dev cache cleared. Starting Astro with a forced server replacement.');
