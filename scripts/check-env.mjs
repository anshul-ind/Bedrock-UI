/**
 * Prints present/missing status for every variable listed in .env.example.
 * Never prints or logs secret values.
 *
 * Usage:
 *   npm run check:env
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const examplePath = path.join(ROOT, '.env.example');
if (!fs.existsSync(examplePath)) {
  console.error('check-env: .env.example not found');
  process.exit(1);
}

const fileVars = new Map();
for (const fileName of ['.env', '.env.local']) {
  const filePath = path.join(ROOT, fileName);
  if (!fs.existsSync(filePath)) continue;
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
    fileVars.set(key, val);
  }
}

const names = [];
for (const line of fs.readFileSync(examplePath, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*(?:#\s*)?([A-Z0-9_]+)\s*=/);
  if (m && !names.includes(m[1])) names.push(m[1]);
}

const rows = names.map((name) => {
  const val = process.env[name] ?? fileVars.get(name) ?? '';
  return { name, status: val ? 'present' : 'missing' };
});

console.table(rows);
