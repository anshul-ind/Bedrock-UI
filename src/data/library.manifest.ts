export type LibraryItem = {
  slug: string;
  title: string;
  category: string;
  image: string;
  video?: string;
  poster?: string;
  orientation: 'landscape';
  aspect: number;
  keywords: string[];
};

const item = (
  slug: string,
  title: string,
  category: string,
  image: string,
  aspect: number,
  video?: string,
  poster?: string,
): LibraryItem => ({
  slug,
  title,
  category,
  image,
  video,
  poster,
  orientation: 'landscape',
  aspect,
  keywords: [title, category, slug].map((word) => word.toLowerCase()),
});

/** Every still and every video. All measured frames are landscape. */
export const library: LibraryItem[] = [
  item('glowcap', 'Glowcap', 'Toggle', '/media/ui-1.jpg', 1.6, '/media/glowcap-v2.mp4', '/media/posters/glowcap-v2.jpg'),
  item('tuner', 'Tuner', 'Slider', '/media/ui-2.jpg', 1.6),
  item('receipt', 'Receipt', 'Pricing', '/media/ui-3.jpg', 1.6),
  item('after-dark', 'After dark', 'Toggle', '/media/ui-4.jpg', 1.6),
  item('ember-tide', 'Ember tide', 'Toggle', '/media/ui-5.jpg', 1.6, '/media/ember-tide-v2.mp4', '/media/posters/ember-tide-v2.jpg'),
  item('signals', 'Signals', 'Cards', '/media/ui-6.jpg', 1.6),
  item('skein', 'Skein', 'Prompt', '/media/ui-7.jpg', 1.6),
  item('glass-tabs', 'Glass tabs', 'Tabs', '/media/ui-8.jpg', 1.6, '/media/glass-tabs-v2.mp4', '/media/posters/glass-tabs-v2.jpg'),
  item('midwater', 'Midwater', 'Layout', '/media/ui-9.jpg', 1.6, '/media/midwater-v2.mp4', '/media/posters/midwater-v2.jpg'),
  item('filters', 'Filters', 'Chips', '/media/ui-10.jpg', 1.6),
  item('trail', 'Trail map', 'Map', '/media/ui-11.jpg', 1.6),
  item('tear-ticket', 'Tear ticket', 'Ticket', '/media/posters/tear-ticket-v2.jpg', 1.6, '/media/tear-ticket-v2.mp4', '/media/posters/tear-ticket-v2.jpg'),
  item('cedro', 'Cedro', 'Product', '/media/posters/cedro-v2.jpg', 1.6, '/media/cedro-v2.mp4', '/media/posters/cedro-v2.jpg'),
  item('selvedge', 'Selvedge', 'Picker', '/media/posters/selvedge-v1.jpg', 1.6, '/media/selvedge-v1.mp4', '/media/posters/selvedge-v1.jpg'),
  item('swish', 'Swish', 'Upload', '/media/posters/swish-v1.jpg', 1.6, '/media/swish-v1.mp4', '/media/posters/swish-v1.jpg'),
  item('taffy', 'Taffy', 'Upload', '/media/posters/taffy-v1.jpg', 1.6, '/media/taffy-v1.mp4', '/media/posters/taffy-v1.jpg'),
  item('volta', 'Volta', 'Meter', '/media/posters/volta-v1.jpg', 1.6, '/media/volta-v1.mp4', '/media/posters/volta-v1.jpg'),
];

export const libraryCount = library.length;
