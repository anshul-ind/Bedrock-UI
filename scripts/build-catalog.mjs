import { createHash } from 'node:crypto';
import { deflateSync } from 'node:zlib';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { categories } from '../src/content/categories.ts';

const root = process.cwd();
const library = join(root, 'src/content/library');
const checkOnly = process.argv.includes('--check');
const required = ['name', 'slug', 'kind', 'category', 'tier', 'description', 'madeFor', 'license', 'tags', 'added', 'canvas', 'aspect', 'bg', 'published'];
const brands = /designs\.here|yourlib|scrolltide|snapblocks/i;
const kinds = new Set(['component', 'background', 'svg', 'email']);
const labels = new Set(categories.flatMap((category) => [category.id, category.label]));

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), 8 + data.length);
  return out;
}
function solidPng(width, height) {
  const raw = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 3 + 1);
    raw[row] = 0;
    for (let x = 0; x < width; x += 1) {
      const i = row + 1 + x * 3;
      raw[i] = 7;
      raw[i + 1] = 8;
      raw[i + 2] = 11;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function sanitizeSvg(source, slug) {
  let text = source
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(?:xlink:)?href\s*=\s*(["'])(?!#)[^"']*\1/gi, '')
    .replace(/\s(?:width|height)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  for (const id of ids) {
    const next = `sx-${slug}-${id}`;
    text = text.replaceAll(`id="${id}"`, `id="${next}"`).replaceAll(`#${id}`, `#${next}`);
  }
  if (!/viewBox=/.test(text)) text = text.replace('<svg', '<svg viewBox="0 0 24 24"');
  return text;
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, name.name);
    if (name.isDirectory()) walk(path, out);
    else if (name.name === 'meta.json') out.push(path);
  }
  return out;
}

function takenSlugs() {
  const text = [
    readFileSync(join(root, 'src/data/designs.ts'), 'utf8'),
    readFileSync(join(root, 'src/data/backgrounds.ts'), 'utf8'),
    readFileSync(join(root, 'src/content/components.manifest.ts'), 'utf8'),
  ].join('\n');
  return new Set([...text.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1]));
}

const errors = [];
const items = [];
const seen = takenSlugs();

for (const metaPath of walk(library)) {
  const dir = dirname(metaPath);
  let meta;
  try {
    meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  } catch {
    errors.push(`${metaPath}: meta.json is not valid JSON`);
    continue;
  }
  for (const field of required) {
    if (meta[field] === undefined || meta[field] === '') errors.push(`${meta.slug || dir}: missing ${field}`);
  }
  if (meta.kind && !kinds.has(meta.kind)) errors.push(`${meta.slug}: unknown kind ${meta.kind}`);
  if (meta.category && !labels.has(meta.category)) errors.push(`${meta.slug}: unknown category ${meta.category}`);
  if (typeof meta.description === 'string' && meta.description.length > 90) errors.push(`${meta.slug}: description is ${meta.description.length} characters`);
  if (meta.tier && meta.tier !== 'free' && meta.tier !== 'pro') errors.push(`${meta.slug}: tier must be free or pro`);
  if (meta.tier === 'pro' && !existsSync(join(dir, 'prompt.md'))) errors.push(`${meta.slug}: Pro item has no prompt.md`);
  if (seen.has(meta.slug)) errors.push(`${meta.slug}: duplicate slug`);
  if (meta.slug) seen.add(meta.slug);
  const poster = ['poster.webp', 'poster.png'].find((name) => existsSync(join(dir, name)));
  if (!poster && meta.kind === 'svg' && !checkOnly) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'poster.png'), solidPng(1280, 800));
  }
  const posterName = ['poster.webp', 'poster.png'].find((name) => existsSync(join(dir, name))) || (meta.kind === 'svg' && !checkOnly ? 'poster.png' : '');
  if (!posterName) errors.push(`${meta.slug}: missing poster`);
  const blob = JSON.stringify(meta) + (existsSync(join(dir, 'source')) ? readdirSync(join(dir, 'source')).map((name) => readFileSync(join(dir, 'source', name), 'utf8')).join('\n') : '');
  if (brands.test(blob)) errors.push(`${meta.slug}: brand string`);
  const preview = ['preview.mp4', 'preview.webp', 'preview.svg', 'preview.png'].find((name) => existsSync(join(dir, name)));
  if (!preview) errors.push(`${meta.slug}: missing preview`);
  if (errors.some((line) => line.startsWith(`${meta.slug}:`))) continue;
  let posterUrl = '';
  if (posterName && !checkOnly) {
    mkdirSync(join(root, 'public/media/library'), { recursive: true });
    posterUrl = `/media/library/${meta.slug}-poster${posterName.endsWith('.webp') ? '.webp' : '.png'}`;
    writeFileSync(join(root, 'public', posterUrl), readFileSync(join(dir, posterName)));
  } else if (posterName) {
    posterUrl = `/media/library/${meta.slug}-poster${posterName.endsWith('.webp') ? '.webp' : '.png'}`;
  }
  let publicSvg = '';
  if (preview?.endsWith('.svg')) {
    const clean = sanitizeSvg(readFileSync(join(dir, preview), 'utf8'), meta.slug);
    publicSvg = `/media/library/${meta.slug}.svg`;
    if (!checkOnly) {
      mkdirSync(join(root, 'public/media/library'), { recursive: true });
      writeFileSync(join(root, 'public', publicSvg), clean);
    }
  }
  const category = categories.find((entry) => entry.id === meta.category || entry.label === meta.category);
  items.push({
    id: `library:${meta.slug}`,
    slug: meta.slug,
    name: meta.name,
    description: meta.description,
    category: category?.label || meta.category,
    kind: meta.kind,
    source: 'library',
    tier: meta.tier,
    madeFor: meta.madeFor,
    tags: meta.tags,
    license: meta.license,
    poster: posterUrl || undefined,
    svg: publicSvg || undefined,
    keywords: [meta.name, meta.category, meta.slug, meta.tier].map((word) => String(word).toLowerCase()),
    previewMode: 'fit',
    aspect: meta.aspect,
    bg: meta.bg,
    mediaFit: 'contain',
    canvas: meta.canvas,
    published: meta.published,
  });
}

const inbox = join(root, 'docs/inbox/20261206-1351-22_4062894.mp4');
if (existsSync(inbox)) {
  const size = statSync(inbox).size;
  if (size > 2 * 1024 * 1024) errors.push('light-on-the-move: clip is over 2 MB and ffmpeg is not available to trim it');
  else if (!checkOnly) {
    mkdirSync(join(root, 'public/media'), { recursive: true });
    writeFileSync(join(root, 'public/media/light-on-the-move.mp4'), readFileSync(inbox));
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

if (checkOnly) {
  console.log(`catalog check ok (${items.length} library item${items.length === 1 ? '' : 's'})`);
  process.exit(0);
}

const body = `import type { CatalogItem } from './catalog';

export const generatedCatalog: CatalogItem[] = ${JSON.stringify(items, null, 2)};
`;
writeFileSync(join(root, 'src/content/catalog.generated.ts'), body);
console.log(`wrote ${items.length} library item(s)`);
console.log(createHash('sha1').update(body).digest('hex').slice(0, 8));
