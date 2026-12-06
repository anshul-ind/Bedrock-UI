import { designs, type Design } from '../data/designs';
import { components } from './components.manifest';
import { glowcapPrompt } from './story';
import { pricing } from './pricing';

export type CatalogTier = 'free' | 'pro';
export type CatalogKind = 'component' | 'background' | 'email';
export type PreviewMode = 'fill' | 'fit';
export type CatalogItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  kind: CatalogKind;
  source: 'template' | 'sutrix';
  tier: CatalogTier;
  madeFor: string[];
  tags: string[];
  license: string;
  poster?: string;
  video?: string;
  design?: Design;
  keywords: string[];
  previewMode: PreviewMode;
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
]);

export function tierForSlug(slug: string, explicitPro?: boolean): CatalogTier {
  return explicitPro || proSlugs.has(slug) ? 'pro' : 'free';
}

export const categoryOrder = ['Actions', 'Controls', 'Forms', 'Status', 'Blocks', 'Cards & Tickets', 'Emails', 'Backgrounds'];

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
    description: design.description,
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
    madeFor,
    tags: [category, item.category, ...madeFor, 'DARK'].map((t) => t.toUpperCase()),
    license: 'Personal & client use',
    poster: item.poster,
    video: item.video,
    keywords: [item.title, category, item.slug, tier].map((word) => word.toLowerCase()),
    previewMode: previewModeFor({ kind: 'component', video: item.video, poster: item.poster }),
  };
});

export const catalog: CatalogItem[] = [...templateItems, ...sutrixItems].sort((a, b) => {
  const group = categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
  if (group !== 0) return group;
  return a.name.localeCompare(b.name);
});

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
