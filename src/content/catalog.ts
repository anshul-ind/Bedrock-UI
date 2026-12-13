import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { designs, type Design } from '../data/designs';
import { mediaPath } from '../lib/media';
import { components } from './components.manifest';
import { glowcapPrompt } from './story';
import { pricing } from './pricing';
import { standaloneMeta } from '../data/standalone';
import cardMediaManifest from './card-media.manifest.json';

const generatedCardMedia = cardMediaManifest as Record<string, { poster?: string; posterV?: string; video?: string; videoV?: string }>;

const publicExists = (webPath?: string) => Boolean(webPath && existsSync(join(process.cwd(), 'public', webPath.replace(/^\//, ''))));

export const CARD_TEXT = 'headline' as const;

export type CatalogTier = 'free' | 'pro';
export type CatalogKind = 'component' | 'background' | 'email' | 'template';
export type CatalogItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  kind: CatalogKind;
  source: 'template' | 'sutrix';
  tier: CatalogTier;
  isNew?: boolean;
  trending?: boolean;
  draft?: boolean;
  addedAt?: string;
  hasSource: boolean;
  hasPrompt: boolean;
  hasCode: boolean;
  supportsTheme: boolean;
  supportsDevices: boolean;
  controls?: { size: boolean; color: boolean; device: boolean };
  previewMode?: 'fit' | 'fill';
  mediaFit?: 'cover' | 'contain';
  bg?: string;
  madeFor: string[];
  tags: string[];
  license: string;
  poster?: string;
  posterV?: string;
  video?: string;
  design?: Design;
  keywords: string[];
};

/** Editable in one place: slugs marked Pro. Everything else defaults to 'free'. */
export const proSlugs = new Set<string>([
  'notch-toolbar',
  'after-dark',
  'dock',
  'ember-tide',
  'glass-tabs',
  'cedro',
  'midwater',
  'logo-sheet',
  'card-ring',
  'hero-grid',
  'footer-glow',
  'dither-wave',
  'glowcap',
  'taffy',
  'tear-ticket',
  'volta',
  'swish',
  'selvedge',
  'blue-ember-lines',
  'ember-flow',
  'sunset-haze',
  'template-heliora-solar',
  'template-sorrel-health',
  'template-ai-search',
]);

export function tierForSlug(slug: string, explicitPro?: boolean): CatalogTier {
  return explicitPro || proSlugs.has(slug) ? 'pro' : 'free';
}

export const categoryOrder = ['Actions', 'Controls', 'Forms', 'Status', 'Blocks', 'Text', 'Cursors', 'Cards & Tickets', 'Emails', 'Templates', 'Backgrounds'];

/** Sutrix stills and videos, filed by what the picture actually is. tier free is CONFIRM. */
const sutrixCategory: Record<string, string> = {
  glowcap: 'Controls',
  tuner: 'Controls',
  receipt: 'Blocks',
  'after-dark': 'Controls',
  'ember-tide': 'Controls',
  signals: 'Blocks',
  skein: 'Forms',
  'glass-tabs': 'Controls',
  midwater: 'Blocks',
  filters: 'Controls',
  trail: 'Blocks',
  'tear-ticket': 'Cards & Tickets',
  cedro: 'Blocks',
  selvedge: 'Controls',
  swish: 'Forms',
  taffy: 'Forms',
  volta: 'Status',
};

const taken = new Set(designs.map((design) => design.slug));

function kindFor(group: string): CatalogKind {
  if (group === 'Backgrounds') return 'background';
  if (group === 'Emails') return 'email';
  return 'component';
}

function hrefFor(item: Pick<CatalogItem, 'kind' | 'slug'>) {
  return item.kind === 'background' ? `/backgrounds/${item.slug}` : `/components/${item.slug}`;
}

const templateItems: CatalogItem[] = designs.map((design) => {
  const kind = kindFor(design.group);
  const madeFor = design.group === 'Emails' ? ['React', 'HTML'] : ['React', 'HTML', 'Figma'];
  const tier = tierForSlug(design.slug, design.pro);
  const cardSnap = `/media/cards/${design.slug}.webp`;
  const poster = publicExists(cardSnap) ? cardSnap : undefined;
  return {
    id: `template:${design.slug}`,
    slug: design.slug,
    name: design.name,
    description: design.description,
    category: design.group,
    kind,
    source: 'template',
    tier,
    hasSource: true,
    hasPrompt: true,
    hasCode: true,
    supportsTheme: true,
    supportsDevices: kind !== 'background',
    controls: standaloneMeta.has(design.slug) ? { size: false, color: true, device: false } : { size: true, color: true, device: kind !== 'background' },
    previewMode: kind === 'background' ? 'fill' : 'fit',
    bg: '#07080b',
    madeFor,
    tags: [...(standaloneMeta.get(design.slug)?.tags ?? [design.group, kind, ...madeFor, 'CSS'])].map((t) => t.toUpperCase()),
    license: 'Personal & client use',
    poster,
    design,
    keywords: [design.name, design.group, design.slug, tier].map((word) => word.toLowerCase()),
  };
});

const sutrixItems: CatalogItem[] = components.map((item) => {
  const slug = taken.has(item.slug) ? `sutrix-${item.slug}` : item.slug;
  const category = sutrixCategory[item.slug] ?? 'Blocks';
  const tier = tierForSlug(slug);
  const madeFor = ['React', 'HTML'];
  return {
    id: `sutrix:${slug}`,
    slug,
    name: item.title,
    description: `${item.title} is a Sutrix UI piece. The library ships a poster${item.video ? ' and a short video' : ''}, not a source file.`,
    category,
    kind: 'component',
    source: 'sutrix',
    tier,
    hasSource: false,
    hasPrompt: item.slug === 'glowcap',
    hasCode: false,
    supportsTheme: false,
    supportsDevices: false,
    madeFor,
    tags: [category, item.category, ...madeFor, 'DARK'].map((t) => t.toUpperCase()),
    license: 'Personal & client use',
    poster: item.poster,
    video: item.video,
    keywords: [item.title, category, item.slug, tier].map((word) => word.toLowerCase()),
  };
});

const newMediaSpecs: Array<{
  slug: string;
  name: string;
  category: 'Backgrounds' | 'Templates' | 'Blocks';
  kind: 'background' | 'template' | 'component';
  mediaKind: 'shaders' | 'templates' | 'root';
  file: string;
  poster: string;
  description: string;
  addedAt: string;
}> = [
  {
    slug: 'aurora-green-glow',
    name: 'Aurora Glow',
    category: 'Backgrounds',
    kind: 'background',
    mediaKind: 'shaders',
    file: 'shader-01-green-aurora.mp4',
    poster: 'shader-01-green-aurora.jpg',
    description: 'A looping emerald aurora shader background for dark hero sections.',
    addedAt: '2026-12-07T10:00:00Z',
  },
  {
    slug: 'blue-ember-lines',
    name: 'Blue Ember Lines',
    category: 'Backgrounds',
    kind: 'background',
    mediaKind: 'shaders',
    file: 'shader-02-blue-orange-lines.mp4',
    poster: 'shader-02-blue-orange-lines.jpg',
    description: 'Flowing cobalt and ember lines over a deep dark canvas.',
    addedAt: '2026-12-07T09:50:00Z',
  },
  {
    slug: 'spectrum-peak',
    name: 'Spectrum Peak',
    category: 'Backgrounds',
    kind: 'background',
    mediaKind: 'shaders',
    file: 'shader-03-blue-red-peak.mp4',
    poster: 'shader-03-blue-red-peak.jpg',
    description: 'A blue-to-crimson luminous crest shader background.',
    addedAt: '2026-12-07T09:40:00Z',
  },
  {
    slug: 'ember-flow',
    name: 'Ember Flow',
    category: 'Backgrounds',
    kind: 'background',
    mediaKind: 'shaders',
    file: 'shader-04-ember-flow.mp4',
    poster: 'shader-04-ember-flow.jpg',
    description: 'Warm drifting ember ribbons on an obsidian backdrop.',
    addedAt: '2026-12-07T09:30:00Z',
  },
  {
    slug: 'sunset-haze',
    name: 'Sunset Haze',
    category: 'Backgrounds',
    kind: 'background',
    mediaKind: 'shaders',
    file: 'shader-05-sunset-haze.mp4',
    poster: 'shader-05-sunset-haze.jpg',
    description: 'Soft horizon haze with subtle atmospheric grain.',
    addedAt: '2026-12-07T09:20:00Z',
  },
  {
    slug: 'template-heliora-solar',
    name: 'Heliora: Solar Landing',
    category: 'Templates',
    kind: 'template',
    mediaKind: 'templates',
    file: 'template-01-heliora-solar.mp4',
    poster: 'template-01-heliora-solar.jpg',
    description: 'Clean energy landing page template with editorial hero and metrics.',
    addedAt: '2026-12-07T09:10:00Z',
  },
  {
    slug: 'template-duely-invoicing',
    name: 'Duely: Invoicing SaaS',
    category: 'Templates',
    kind: 'template',
    mediaKind: 'templates',
    file: 'template-02-duely-invoicing.mp4',
    poster: 'template-02-duely-invoicing.jpg',
    description: 'Modern invoicing SaaS marketing template with interactive billing preview.',
    addedAt: '2026-12-07T09:00:00Z',
  },
  {
    slug: 'template-sorrel-health',
    name: 'Sorrel: Healthcare AI',
    category: 'Templates',
    kind: 'template',
    mediaKind: 'templates',
    file: 'template-03-sorrel-health.mp4',
    poster: 'template-03-sorrel-health.jpg',
    description: 'Clinical AI landing page template with calm typography and trust sections.',
    addedAt: '2026-12-07T08:50:00Z',
  },
  {
    slug: 'template-auth-ai',
    name: 'Auth: AI Insight',
    category: 'Templates',
    kind: 'template',
    mediaKind: 'templates',
    file: 'template-04-auth-ai.mp4',
    poster: 'template-04-auth-ai.jpg',
    description: 'AI analytics product template with dark bento cards and live telemetry.',
    addedAt: '2026-12-07T08:40:00Z',
  },
  {
    slug: 'template-ai-search',
    name: 'AI Search: "Be the answer"',
    category: 'Templates',
    kind: 'template',
    mediaKind: 'templates',
    file: 'template-05-ai-search.mp4',
    poster: 'template-05-ai-search.jpg',
    description: 'AI search optimization landing page template with bold statement hero.',
    addedAt: '2026-12-07T08:30:00Z',
  },
  // Additional unique component & template videos discovered in public/media/
  ...(['arc-wave-v2.mp4', 'cairn-v1.mp4', 'clutch-v1.mp4', 'depth-carousel-v1.mp4', 'morph-pill-card-v1.mp4', 'myriad-v1.mp4', 'petal-dissolve-v1.mp4', 'portfolio-pavement.mp4', 'signal-v2.mp4', 'slide-to-confirm-v1.mp4', 'tilted-wall-v1.mp4', 'time-stack-v1.mp4'] as const).map((file, i) => {
    const slug = file.replace(/\.(mp4|webm)$/, '').replace(/-v\d+$/, '');
    const name = slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
    return {
      slug,
      name,
      category: 'Blocks' as const,
      kind: 'component' as const,
      mediaKind: 'root' as const,
      file,
      poster: `${slug}.jpg`,
      description: `${name} animated UI showcase clip.`,
      addedAt: `2026-12-06T12:${String(50 - i).padStart(2, '0')}:00Z`,
    };
  }),
  ...(['cortex.webm', 'either.mp4', 'fabrica.mp4', 'heliotrope.mp4', 'hushfall.mp4', 'mire-v2.mp4', 'otis.mp4', 'pouterby.mp4', 'rhea.mp4', 'saanjh.mp4', 'sable.mp4', 'solano.mp4', 'sprig.mp4', 'swayline.mp4', 'whisker-ops.mp4'] as const).map((file, i) => {
    const slug = 'template-' + file.replace(/\.(mp4|webm)$/, '').replace(/-v\d+$/, '');
    const name = file.replace(/\.(mp4|webm)$/, '').replace(/-v\d+$/, '').split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
    return {
      slug,
      name,
      category: 'Templates' as const,
      kind: 'template' as const,
      mediaKind: 'templates' as const,
      file,
      poster: `${slug}.jpg`,
      description: `${name} website template preview.`,
      addedAt: `2026-12-05T12:${String(50 - i).padStart(2, '0')}:00Z`,
    };
  }),
];

const newMediaItems: CatalogItem[] = newMediaSpecs
  .map((spec) => {
    const tier = tierForSlug(spec.slug);
    // The maintained template clips live in public/media/Templates (capital T),
    // while new template clips can live in the canonical lowercase folder.
    // Prefer the canonical path and fall back to the existing legacy folder.
    const videoCandidates = spec.mediaKind === 'root'
      ? [`/media/${spec.file}`]
      : [mediaPath(spec.mediaKind, spec.file), ...(spec.mediaKind === 'templates' ? [`/media/Templates/${spec.file}`] : [])];
    const video = videoCandidates.find(publicExists);
    const posterCandidate = mediaPath('posters', spec.poster);
    const hasVideo = publicExists(video);
    const hasPoster = publicExists(posterCandidate);
    if (!hasVideo && import.meta.env.DEV) console.warn(`[catalog] missing media for ${spec.slug}: ${videoCandidates.join(', ')}`);
    return {
      id: `sutrix:${spec.slug}`,
      slug: spec.slug,
      name: spec.name,
      description: spec.description,
      category: spec.category,
      kind: spec.kind,
      source: 'sutrix' as const,
      tier,
      isNew: spec.addedAt.startsWith('2026-12-07'),
      trending: spec.addedAt.startsWith('2026-12-07'),
      draft: !hasVideo,
      addedAt: spec.addedAt,
      hasSource: false,
      hasPrompt: false,
      hasCode: false,
      supportsTheme: false,
      supportsDevices: false,
      previewMode: 'fill' as const,
      mediaFit: 'cover' as const,
      bg: '#07080b',
      madeFor: ['React', 'HTML'],
      tags: [spec.category, 'VIDEO', 'LOOP', 'DARK'].map((t) => t.toUpperCase()),
      license: 'Personal & client use',
      video: hasVideo ? video : undefined,
      poster: hasPoster ? posterCandidate : undefined,
      keywords: [spec.name, spec.category, spec.slug, tier, 'new'].map((w) => w.toLowerCase()),
    };
  })
  .filter((item) => !item.draft);

const existingItems: CatalogItem[] = [...templateItems, ...sutrixItems].sort((a, b) => {
  const group = categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
  if (group !== 0) return group;
  return a.name.localeCompare(b.name);
});

const rawCatalog: CatalogItem[] = [
  ...newMediaItems.sort((a, b) => (b.addedAt ?? '').localeCompare(a.addedAt ?? '')),
  ...existingItems,
];

const seenSlugs = new Set<string>();
export const catalog: CatalogItem[] = rawCatalog.filter((item) => {
  if (seenSlugs.has(item.slug)) {
    if (import.meta.env.DEV) console.warn(`[catalog] duplicate slug ignored: ${item.slug}`);
    return false;
  }
  seenSlugs.add(item.slug);
  const generatedMedia = generatedCardMedia[item.slug];
  const poster = generatedMedia?.poster ?? `/media/cards/${item.slug}.webp`;
  if (publicExists(poster)) {
    item.posterV = generatedMedia?.posterV;
    item.poster = item.posterV ? `${poster}?v=${item.posterV}` : poster;
  }
  if (generatedMedia?.video && generatedMedia.videoV) item.video = `${generatedMedia.video}?v=${generatedMedia.videoV}`;
  return true;
});

export const trendingCatalog = catalog.filter((item) => item.trending);
export const componentCatalog = catalog.filter((item) => item.kind !== 'background');
export const backgroundCatalog = catalog.filter((item) => item.kind === 'background');

export function categoriesOf(items: CatalogItem[]) {
  return categoryOrder
    .map((name) => ({ name, count: items.filter((item) => item.category === name).length }))
    .filter((group) => group.count > 0);
}

export function itemHref(item: CatalogItem) {
  return hrefFor(item);
}

export function relatedFor(item: CatalogItem, pool: CatalogItem[], limit = 9): CatalogItem[] {
  const hasUsablePreview = (entry: CatalogItem) => Boolean(entry.design || entry.video || entry.poster);
  const itemTags = new Set(item.tags.map((tag) => tag.toLowerCase()));
  const seen = new Set([item.slug]);
  const sameCategory = pool.filter((entry) => entry.slug !== item.slug && entry.category === item.category && hasUsablePreview(entry));
  const sharedTags = pool.filter((entry) =>
    !seen.has(entry.slug)
    && entry.category !== item.category
    && hasUsablePreview(entry)
    && entry.tags.some((tag) => itemTags.has(tag.toLowerCase()))
  );
  const others = pool.filter((entry) =>
    !seen.has(entry.slug)
    && entry.category !== item.category
    && hasUsablePreview(entry)
    && !sharedTags.includes(entry)
  );
  return [...sameCategory, ...sharedTags, ...others]
    .filter((entry, position, entries) => entries.findIndex((candidate) => candidate.slug === entry.slug) === position)
    .slice(0, limit);
}

export function agentText(item: CatalogItem) {
  const standalone = standaloneMeta.get(item.slug);
  if (standalone) return standalone.prompt;
  if (item.slug === 'glowcap') {
    const files = glowcapPrompt.rows.map((row) => `${row.path} (${row.lines} lines)`).join('\n');
    return `${glowcapPrompt.heading}\n\n${files}\n\n${glowcapPrompt.footerLeft}. ${glowcapPrompt.footerRight}.`;
  }
  if (item.design) {
    return [
      `Add the ${item.name} component from the Sutrix UI library to this project.`,
      'Create the files shown on its page. Keep the class names and the CSS variables (--dh-accent, --dh-fg, --dh-bg, and the rest) so the piece matches the preview.',
      'Do not add a dependency for it. Sizes are in em.',
    ].join('\n');
  }
  return [
    `Rebuild ${item.name} for this project.`,
    `Reference still: ${item.poster ?? 'none'}.`,
    item.video ? `Reference video: ${item.video}.` : '',
    'Match the still. Do not invent props that are not visible.',
  ].filter(Boolean).join('\n');
}

export const planLine = pricing.plans.map((plan) => `${plan.name} $${plan.price}${plan.unit}`).join(', ');
