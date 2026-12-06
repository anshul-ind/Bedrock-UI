import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const assetRe = /["'(](\/(?:blocks|media|emails)\/[^"'()\s]+)/g;

function chunks(source) {
  const parts = source.split(/\n\s*slug:\s*'/);
  return parts.slice(1).map((part) => {
    const slug = part.slice(0, part.indexOf("'"));
    const group = part.match(/group:\s*'([^']+)'/)?.[1] ?? '';
    const pro = /pro:\s*true/.test(part.slice(0, 400));
    return { slug, group, pro, body: part };
  });
}

function localAssets(text) {
  return [...new Set([...text.matchAll(assetRe)].map((match) => match[1].split('?')[0]))].filter((url) => /\.(png|jpe?g|webp|gif|avif|mp4)$/i.test(url));
}

function fileState(url) {
  const file = join(root, 'public', decodeURIComponent(url.replace(/^\//, '')));
  if (!existsSync(file)) return { ok: false, note: 'missing' };
  const size = statSync(file).size;
  if (!url.endsWith('.svg') && size <= 5 * 1024) return { ok: false, note: `${size} bytes` };
  return { ok: true, note: `${Math.round(size / 1024)} KB` };
}

const designs = chunks(readFileSync(join(root, 'src/data/designs.ts'), 'utf8'));
const manifest = readFileSync(join(root, 'src/content/components.manifest.ts'), 'utf8');
const media = manifest.split(/slug:\s*'/).slice(1).map((part) => ({
  slug: part.slice(0, part.indexOf("'")),
  poster: part.match(/poster:\s*'([^']+)'/)?.[1],
  video: part.match(/video:\s*'([^']+)'/)?.[1],
}));
const backgroundSource = readFileSync(join(root, 'src/data/backgrounds.ts'), 'utf8');
const backgroundSlugs = [...backgroundSource.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1]);
const taken = new Set(designs.map((design) => design.slug));

const rows = [];

for (const design of designs) {
  const urls = localAssets(design.body).filter((url) => !url.endsWith('.svg'));
  const states = urls.map((url) => ({ url, ...fileState(url) }));
  const missing = states.filter((state) => !state.ok);
  let asset = 'no raster assets; pixels not checked';
  let checked = 'manual';
  if (missing.length) {
    asset = `missing ${missing.map((state) => `${state.url} (${state.note})`).join(', ')}`;
    checked = 'automated';
  } else if (states.some((state) => state.note.endsWith('bytes'))) {
    asset = `present but under 5 KB: ${states.filter((state) => state.note.endsWith('bytes')).map((state) => state.url).join(', ')}; pixels not checked`;
    checked = 'manual';
  } else if (urls.length) {
    asset = `${urls.length} raster file(s) on disk; pixels not checked`;
    checked = 'manual';
  }
  const kind = design.group === 'Backgrounds' ? 'background' : 'component';
  rows.push({
    slug: design.slug,
    category: design.group,
    tier: design.pro ? 'pro' : 'free',
    preview: 'live html',
    asset,
    checked,
    route: kind === 'background' ? `/backgrounds/${design.slug}` : `/components/${design.slug}`,
    hide: missing.some((state) => state.note === 'missing'),
  });
}

for (const item of media) {
  const slug = taken.has(item.slug) ? `sutrix-${item.slug}` : item.slug;
  const mediaUrl = item.video || item.poster;
  const state = mediaUrl ? fileState(mediaUrl) : { ok: false, note: 'missing' };
  rows.push({
    slug,
    category: 'sutrix',
    tier: 'see catalog',
    preview: item.video ? 'video' : 'poster',
    asset: state.ok ? `file ${state.note}` : `${state.note} ${mediaUrl}`,
    checked: 'automated',
    route: `/components/${slug}`,
    hide: state.note === 'missing',
  });
}

for (const slug of backgroundSlugs) {
  rows.push({
    slug,
    category: 'Backgrounds',
    tier: 'see catalog',
    preview: 'live shader',
    asset: 'drawn on a canvas; pixels not checked',
    checked: 'manual',
    route: `/backgrounds/${slug}`,
    hide: false,
  });
}

const lines = [
  '# Catalog audit',
  '',
  'The script checks files on disk. It does not open a browser and does not claim a card has visible pixels.',
  '`.gitignore` keeps paid-kit artwork out of git (`Artwork from a paid kit; not ours to redistribute.` and `Images used only by Pro designs.`). Those filenames are not referenced by the current design HTML, so they were not un-ignored and they were not used as a reason to unpublish.',
  '`checked by` is `automated` when the result is a file exists / size / missing-path check. It is `manual` when a person still has to look at the card.',
  'Detail routes are the page paths. This script does not send HTTP requests.',
  '',
  '| slug | category | tier | preview | asset check | checked by | detail route | hide |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...rows.map((row) => `| ${row.slug} | ${row.category} | ${row.tier} | ${row.preview} | ${row.asset.replaceAll('|', '/')} | ${row.checked} | ${row.route} | ${row.hide ? 'yes' : 'no'} |`),
  '',
  `Items checked: ${rows.length}.`,
  '',
];

mkdirSync(join(root, 'docs'), { recursive: true });
writeFileSync(join(root, 'docs/catalog-audit.md'), lines.join('\n'));
const hidden = rows.filter((row) => row.hide);
console.log(hidden.map((row) => `${row.slug}: ${row.asset}`).join('\n') || 'no missing rasters');
console.log(`wrote docs/catalog-audit.md (${rows.length})`);
