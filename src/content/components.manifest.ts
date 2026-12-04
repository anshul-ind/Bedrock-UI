export type ComponentItem = {
  slug: string;
  title: string;
  category: string;
  video?: string;
  poster: string;
  accent?: string;
};

/**
 * One entry per component. Posters are local files.
 * A video is attached only when its first frame is that component.
 */
export const components: ComponentItem[] = [
  {
    slug: 'glowcap',
    title: 'Glowcap',
    category: 'Toggle',
    video: '/media/glowcap-v2.mp4',
    poster: '/media/posters/glowcap-v2.jpg',
    accent: 'sky',
  },
  {
    slug: 'tuner',
    title: 'Tuner',
    category: 'Slider',
    poster: '/media/ui-2.jpg',
    accent: 'mint',
  },
  {
    slug: 'receipt',
    title: 'Receipt',
    category: 'Pricing',
    poster: '/media/ui-3.jpg',
    accent: 'pink',
  },
  {
    slug: 'after-dark',
    title: 'After dark',
    category: 'Toggle',
    poster: '/media/ui-4.jpg',
    accent: 'peach',
  },
  {
    slug: 'ember-tide',
    title: 'Ember tide',
    category: 'Toggle',
    video: '/media/ember-tide-v2.mp4',
    poster: '/media/posters/ember-tide-v2.jpg',
    accent: 'sky',
  },
  {
    slug: 'signals',
    title: 'Signals',
    category: 'Cards',
    poster: '/media/ui-6.jpg',
    accent: 'lavender',
  },
  {
    slug: 'skein',
    title: 'Skein',
    category: 'Prompt',
    poster: '/media/ui-7.jpg',
    accent: 'butter',
  },
  {
    slug: 'glass-tabs',
    title: 'Glass tabs',
    category: 'Tabs',
    video: '/media/glass-tabs-v2.mp4',
    poster: '/media/posters/glass-tabs-v2.jpg',
    accent: 'mint',
  },
  {
    slug: 'midwater',
    title: 'Midwater',
    category: 'Layout',
    video: '/media/midwater-v2.mp4',
    poster: '/media/posters/midwater-v2.jpg',
    accent: 'peach',
  },
  {
    slug: 'filters',
    title: 'Filters',
    category: 'Chips',
    poster: '/media/ui-10.jpg',
    accent: 'sky',
  },
  {
    slug: 'trail',
    title: 'Trail map',
    category: 'Map',
    poster: '/media/ui-11.jpg',
    accent: 'butter',
  },
  {
    slug: 'tear-ticket',
    title: 'Tear ticket',
    category: 'Ticket',
    video: '/media/tear-ticket-v2.mp4',
    poster: '/media/posters/tear-ticket-v2.jpg',
    accent: 'pink',
  },
  {
    slug: 'cedro',
    title: 'Cedro',
    category: 'Product',
    video: '/media/cedro-v2.mp4',
    poster: '/media/posters/cedro-v2.jpg',
    accent: 'butter',
  },
  {
    slug: 'selvedge',
    title: 'Selvedge',
    category: 'Picker',
    video: '/media/selvedge-v1.mp4',
    poster: '/media/posters/selvedge-v1.jpg',
    accent: 'lavender',
  },
  {
    slug: 'swish',
    title: 'Swish',
    category: 'Upload',
    video: '/media/swish-v1.mp4',
    poster: '/media/posters/swish-v1.jpg',
    accent: 'mint',
  },
  {
    slug: 'taffy',
    title: 'Taffy',
    category: 'Upload',
    video: '/media/taffy-v1.mp4',
    poster: '/media/posters/taffy-v1.jpg',
    accent: 'peach',
  },
  {
    slug: 'volta',
    title: 'Volta',
    category: 'Meter',
    video: '/media/volta-v1.mp4',
    poster: '/media/posters/volta-v1.jpg',
    accent: 'sky',
  },
];

export const componentCount = components.length;
