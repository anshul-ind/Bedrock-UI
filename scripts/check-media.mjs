import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, extname, join, relative } from 'node:path';

const root = process.cwd();
const publicDir = join(root, 'public');
const cardMedia = JSON.parse(readFileSync(join(root, 'src/content/card-media.manifest.json'), 'utf8'));

function walkFiles(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

const allPublicFiles = walkFiles(publicDir).map((f) => '/' + relative(publicDir, f).replace(/\\/g, '/'));
const lowerMap = new Map(allPublicFiles.map((p) => [p.toLowerCase(), p]));

function exactCaseExists(relWebPath) {
  const parts = relWebPath.replace(/^\//, '').split('/');
  let cur = publicDir;
  for (const part of parts) {
    if (!existsSync(cur)) return false;
    const entries = readdirSync(cur);
    if (!entries.includes(part)) return false;
    cur = join(cur, part);
  }
  return true;
}

function suggestNearest(targetPath) {
  const name = basename(targetPath).toLowerCase().replace(/\.[^.]+$/, '');
  const tokens = name.split(/[-_.\s]+/).filter(Boolean);
  let best = '';
  let bestScore = 0;
  for (const candidate of allPublicFiles) {
    const cName = basename(candidate).toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (cName.includes(tok)) score += tok.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return bestScore > 0 ? best : '(none)';
}

// Parse entries from components.manifest.ts and catalog.ts
const entries = [];
const manifestText = readFileSync(join(root, 'src/content/components.manifest.ts'), 'utf8');
for (const block of manifestText.split(/\{\s*slug:/).slice(1)) {
  const slug = block.match(/^\s*'([^']+)'/)?.[1];
  const video = block.match(/video:\s*'([^']+)'/)?.[1];
  const poster = block.match(/poster:\s*'([^']+)'/)?.[1];
  if (slug) {
    if (video) entries.push({ slug, field: 'video', path: video, draft: false });
    const cardPoster = `/media/cards/${slug}.webp`;
    if (existsSync(join(publicDir, cardPoster.replace(/^\//, '')))) {
      entries.push({ slug, field: 'poster', path: cardPoster, hasVideo: Boolean(video), draft: false });
    } else if (poster) {
      entries.push({ slug, field: 'poster', path: poster, hasVideo: Boolean(video), draft: false });
    } else if (video) {
      entries.push({ slug, field: 'poster', path: '(missing poster)', hasVideo: true, draft: false });
    }
  }
}

const catalogText = readFileSync(join(root, 'src/content/catalog.ts'), 'utf8');
const newMediaSection = catalogText.split('const newMediaSpecs')[1]?.split('const newMediaItems')[0] ?? '';
for (const block of newMediaSection.split(/\{\s*slug:/).slice(1)) {
  const slug = block.match(/^\s*'([^']+)'/)?.[1];
  const mediaKind = block.match(/mediaKind:\s*'([^']+)'/)?.[1];
  const file = block.match(/file:\s*'([^']+)'/)?.[1];
  const poster = block.match(/poster:\s*'([^']+)'/)?.[1];
  const draft = /draft:\s*true/.test(block);
  if (slug && mediaKind && file) {
    const candidates = mediaKind === 'templates'
      ? [`/media/templates/${file}`, `/media/Templates/${file}`]
      : [`/media/${mediaKind}/${file}`];
    const vPath = candidates.find(exactCaseExists) ?? candidates[0];
    const isDraft = draft || !exactCaseExists(vPath);
    entries.push({ slug, field: 'video', path: vPath, draft: isDraft });
    const cardPoster = `/media/cards/${slug}.webp`;
    if (existsSync(join(publicDir, cardPoster.replace(/^\//, '')))) {
      entries.push({ slug, field: 'poster', path: cardPoster, hasVideo: true, draft: isDraft });
    } else if (poster) {
      entries.push({ slug, field: 'poster', path: `/media/posters/${poster}`, hasVideo: true, draft: isDraft });
    } else {
      entries.push({ slug, field: 'poster', path: '(missing poster)', hasVideo: true, draft: isDraft });
    }
  }
}

for (const [slug, media] of Object.entries(cardMedia)) {
  const posterPath = media.poster;
  if (!posterPath || !media.posterV) {
    entries.push({ slug, field: 'posterV', path: posterPath ?? '(missing poster)', draft: false });
  } else {
    const file = join(publicDir, posterPath.replace(/^\//, ''));
    const hash = existsSync(file) ? createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 16) : '';
    entries.push({ slug, field: 'posterV', path: posterPath, expectedHash: media.posterV, actualHash: hash, draft: false });
  }
  if (media.video && media.videoV) {
    const file = join(publicDir, media.video.replace(/^\//, ''));
    const hash = existsSync(file) ? createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 16) : '';
    entries.push({ slug, field: 'videoV', path: media.video, expectedHash: media.videoV, actualHash: hash, draft: false });
  }
}

const rows = [];
let fatalErrors = 0;
let warnings = 0;

for (const entry of entries) {
  const diskPath = join(publicDir, entry.path.replace(/^\//, ''));
  let status = 'OK';
  let suggestion = '';
  const ext = extname(entry.path).toLowerCase();

  if (entry.path === '(missing poster)') {
    status = 'MISSING';
  } else if (!['.mp4', '.webm', '.jpg', '.jpeg', '.png', '.webp', '.svg'].includes(ext)) {
    status = 'BAD-EXT';
  } else if (!existsSync(diskPath)) {
    status = 'MISSING';
    suggestion = suggestNearest(entry.path);
  } else if (!exactCaseExists(entry.path)) {
    status = 'CASE-MISMATCH';
    suggestion = lowerMap.get(entry.path.toLowerCase()) ?? '';
  } else if (statSync(diskPath).size === 0) {
    status = 'ZERO-BYTES';
  } else if (entry.expectedHash && entry.expectedHash !== entry.actualHash) {
    status = 'HASH-MISMATCH';
  }

  if (status !== 'OK') {
    if (entry.field === 'poster' && entry.hasVideo) {
      warnings += 1;
    } else if (entry.draft) {
      warnings += 1;
    } else {
      fatalErrors += 1;
    }
  }
  rows.push({ slug: entry.slug, field: entry.field, path: entry.path, status, draft: entry.draft ? 'draft' : '', suggestion });
}

const bad = rows.filter((r) => r.status !== 'OK');
console.log(`check:media — ${rows.length} checks, ${rows.length - bad.length} OK, ${bad.length} issues (${fatalErrors} errors, ${warnings} warnings)`);
if (bad.length > 0) {
  console.table(bad);
}
if (fatalErrors > 0) {
  process.exit(1);
}
