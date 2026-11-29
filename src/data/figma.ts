// The Figma file that holds every design as a component, and where each one lives in it.
// Visitors can only open these links if the file is shared as "Anyone with the link can view".
export const figmaFile = 'https://www.figma.com/design/iT3RcvgOPoYFj5quOhMLXJ/Designs.here';

const nodes: Record<string, string> = {
  button: '19-2',
  'key-chip': '19-4',
  toggle: '19-10',
  'segmented-control': '19-21',
  slider: '19-22',
  'text-field': '19-26',
  checkbox: '19-38',
  badge: '19-45',
  'dither-wave': '20-2',
  hero: '20-1428',
  pricing: '20-1453',
  'feature-grid': '20-1499',
};

/** The link to one design's component in the Figma file, or undefined if it has none yet. */
export const figmaLink = (slug: string) => (nodes[slug] ? `${figmaFile}?node-id=${nodes[slug]}` : undefined);
