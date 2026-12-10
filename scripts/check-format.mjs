import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = new URL('../', import.meta.url);
const rootPath = decodeURIComponent(root.pathname).replace(/^\//, '');
const dirs = ['src', 'scripts'];
const extensions = new Set(['.astro', '.ts', '.tsx', '.mjs', '.css', '.json']);
const errors = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (extensions.has(entry.name.slice(entry.name.lastIndexOf('.')))) {
      const text = await readFile(path, 'utf8');
      text.split(/\r?\n/).forEach((line, index) => {
        if (/[ \t]+$/.test(line)) errors.push(`${relative(rootPath, path)}:${index + 1}: trailing whitespace`);
      });
      if (!text.endsWith('\n')) errors.push(`${relative(rootPath, path)}: missing final newline`);
    }
  }
}

for (const dir of dirs) await walk(join(rootPath, dir));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Formatting checks passed.');
