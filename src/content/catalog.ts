import { designs, type Design } from '../data/designs';
import { components } from './components.manifest';
import { categoryOrder } from './categories';
import { generatedCatalog } from './catalog.generated';
import { glowcapPrompt } from './story';
import { pricing } from './pricing';

export type CatalogTier = 'free' | 'pro';
export type CatalogKind = 'component' | 'background' | 'email' | 'svg';
export type PreviewMode = 'fill' | 'fit';
export type MediaFit = 'cover' | 'contain';
export type CatalogItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  kind: CatalogKind;
  source: 'template' | 'sutrix' | 'library';
  tier: CatalogTier;
  madeFor: string[];
  tags: string[];
  license: string;
  poster?: string;
  video?: string;
  svg?: string;
  design?: Design;
  keywords: string[];
  previewMode: PreviewMode;
  /** Width / height of the poster or video. Designs use the stage ratio. */
  aspect: number;
  /** Poster-edge colour. Letterboxed media sits on this. */
  bg: string;
  mediaFit: MediaFit;
  /** Live preview is laid out at this size, then scaled to the card. */
  canvas?: { w: number; h: number };
  /** False hides the item from lists, search, related cards, and the sitemap. */
  published?: boolean;
};

export const DEFAULT_CANVAS = { w: 880, h: 550 };

const INTERNAL_COPY = /poster|source file|the library|sutrix ui piece/i;

/** One public sentence. Internal notes about files and the library stay out. */
export function publicDescription(name: string, category: string, raw: string) {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (clean && !INTERNAL_COPY.test(clean) && clean.length <= 90) return clean;
  const line = `${name} is a ${category.toLowerCase()} piece for a page.`;
  return line.length <= 90 ? line : name.slice(0, 90);
}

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
]);

export function tierForSlug(slug: string, explicitPro?: boolean): CatalogTier {
  return explicitPro || proSlugs.has(slug) ? 'pro' : 'free';
}

export { categoryOrder };

/** "headline" shows a short sample title on cards. "none" leaves the background alone. */
export const CARD_TEXT: 'headline' | 'none' = 'headline';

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

export function previewModeFor(input: { kind: CatalogKind; video?: string; poster?: string; design?: Design }): PreviewMode {
  if (input.kind === 'background' || input.video || input.poster) return 'fill';
  if (input.design && /<canvas[\s>]/i.test(input.design.html)) return 'fill';
  return 'fit';
}

const STAGE_RATIO = 16 / 10;

/** Within 8% of 16/10 the frame can crop. Otherwise the whole picture stays visible. */
export function mediaFitFor(aspect: number): MediaFit {
  return Math.abs(aspect - STAGE_RATIO) / STAGE_RATIO <= 0.08 ? 'cover' : 'contain';
}

/** Measured from the local poster or video. Edge colour is the average of the four corners. */
const mediaMeta: Record<string, { aspect: number; bg: string }> = {
  glowcap: { aspect: 1404 / 878, bg: '#F1EFE6' },
  tuner: { aspect: 1720 / 1076, bg: '#EBE5D8' },
  receipt: { aspect: 1440 / 900, bg: '#E4E2D8' },
  'after-dark': { aspect: 1272 / 796, bg: '#1F1C27' },
  'ember-tide': { aspect: 1338 / 836, bg: '#121218' },
  signals: { aspect: 1728 / 1080, bg: '#2A2E30' },
  skein: { aspect: 1360 / 850, bg: '#02060A' },
  'glass-tabs': { aspect: 1500 / 938, bg: '#D4D4D4' },
  midwater: { aspect: 1418 / 886, bg: '#DEDAD0' },
  filters: { aspect: 1692 / 1058, bg: '#F0EDE4' },
  trail: { aspect: 1620 / 1012, bg: '#27201B' },
  'tear-ticket': { aspect: 1474 / 922, bg: '#E6E2D6' },
  cedro: { aspect: 1460 / 912, bg: '#E0E7D7' },
  selvedge: { aspect: 1586 / 992, bg: '#0A0A0A' },
  swish: { aspect: 1532 / 958, bg: '#0C0D11' },
  taffy: { aspect: 1222 / 764, bg: '#ECEBE5' },
  volta: { aspect: 1462 / 914, bg: '#EAE9E4' },
};

function hrefFor(item: Pick<CatalogItem, 'kind' | 'slug'>) {
  return item.kind === 'background' ? `/backgrounds/${item.slug}` : `/components/${item.slug}`;
}

const templateItems: CatalogItem[] = designs.map((design) => {
  const kind = kindFor(design.group);
  const madeFor = design.group === 'Emails' ? ['React', 'HTML'] : ['React', 'HTML', 'Figma'];
  const tier = tierForSlug(design.slug, design.pro);
  return {
    id: `template:${design.slug}`,
    slug: design.slug,
    name: design.name,
    description: publicDescription(design.name, design.group, design.description),
    category: design.group,
    kind,
    source: 'template',
    tier,
    madeFor,
    tags: [design.group, kind, ...madeFor, 'CSS'].map((t) => t.toUpperCase()),
    license: 'Personal & client use',
    design,
    keywords: [design.name, design.group, design.slug, tier].map((word) => word.toLowerCase()),
    previewMode: previewModeFor({ kind, design }),
    aspect: STAGE_RATIO,
    bg: '#07080b',
    mediaFit: 'cover',
  };
});

const sutrixItems: CatalogItem[] = components.map((item) => {
  const slug = taken.has(item.slug) ? `sutrix-${item.slug}` : item.slug;
  const category = sutrixCategory[item.slug] ?? 'Blocks';
  const tier = tierForSlug(slug);
  const madeFor = ['React', 'HTML'];
  const meta = mediaMeta[item.slug] ?? { aspect: STAGE_RATIO, bg: '#07080b' };
  return {
    id: `sutrix:${slug}`,
    slug,
    name: item.title,
    description: publicDescription(item.title, category, ''),
    category,
    kind: 'component',
    source: 'sutrix',
    tier,
    madeFor,
    tags: [category, item.category, ...madeFor, 'DARK'].map((t) => t.toUpperCase()),
    license: 'Personal & client use',
    poster: item.poster,
    video: item.video,
    keywords: [item.title, category, item.slug, tier].map((word) => word.toLowerCase()),
    previewMode: previewModeFor({ kind: 'component', video: item.video, poster: item.poster }),
    aspect: meta.aspect,
    bg: meta.bg,
    mediaFit: mediaFitFor(meta.aspect),
  };
});

const allItems: CatalogItem[] = [...templateItems, ...sutrixItems, ...generatedCatalog].sort((a, b) => {
  const group = categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
  if (group !== 0) return group;
  return a.name.localeCompare(b.name);
});

export const catalog: CatalogItem[] = allItems.filter((item) => item.published !== false);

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

/** Three other cards from the same category, else the closest category in categoryOrder. */
export function moreLike(item: CatalogItem, list: CatalogItem[], count = 3): CatalogItem[] {
  const others = (category: string) => list.filter((entry) => entry.category === category && entry.slug !== item.slug);
  const same = others(item.category);
  if (same.length >= count) return same.slice(0, count);
  const start = categoryOrder.indexOf(item.category);
  const nearest = categoryOrder
    .map((name, index) => ({ name, index, distance: start < 0 ? index + 1 : Math.abs(index - start) }))
    .filter((entry) => entry.name !== item.category)
    .sort((a, b) => a.distance - b.distance || a.index - b.index);
  for (const entry of nearest) {
    const picks = others(entry.name);
    if (picks.length >= count) return picks.slice(0, count);
  }
  return [];
}

export function agentText(item: CatalogItem) {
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
