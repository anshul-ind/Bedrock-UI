import { site as brand } from '../content/site';

export const site = {
  brand: brand.brand,
  wordmark: brand.wordmark,
  frameLabel: 'bedrock.dev',
  contactEmail: brand.supportEmail,
  nav: [
    { label: 'Components', href: '/components' },
    { label: 'Backgrounds', href: '/backgrounds' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'How it works', href: '/how-it-works' },
    { label: 'FAQ', href: '/faq' },
  ],
  sponsors: {
    spotsTotal: 3,
    spotsTaken: 0,
    pricePerSpotUSD: 100,
    contactEmail: brand.supportEmail,
    items: [] as { name: string; pitch: string; href: string; logo: string }[],
  },
  hero: {
    line1: 'Interfaces with a pulse,',
    line2: 'ready to paste.',
    sub: 'A dark UI library of small, finished components and shader backgrounds. Copy one, drop it in, ship.',
    cta: 'Browse the library →',
  },
  story: {
    eyebrow: 'How it works',
    headline: 'From our library to your project.',
    headlineMuted: 'Three moves.',
    sub: 'Pick a component, copy its prompt, and let your agent write the files.',
    steps: [
      {
        n: '01',
        title: 'Pick from the library',
        body: 'Watch the piece move before you take it, either as a live demo or a short recording.',
      },
      {
        n: '02',
        title: 'Copy one prompt',
        body: 'The prompt lists every file, written out, with the versions pinned so the agent is not guessing.',
      },
      {
        n: '03',
        title: 'Your agent builds it',
        body: 'Paste it into your editor. The agent writes the files, installs, and runs the same component.',
      },
    ],
  },
  gallery: {
    sentence: 'Every component and shader background, running live. Copy one prompt and ship.',
    cta: 'Browse the library →',
    caption: 'New components most weeks',
    chip: 'Library',
  },
  sponsor: {
    titleLead: 'Put your product',
    titleRest: 'next to the menu.',
    body: 'A small mark in the navigation, seen by people who are already choosing an interface to ship.',
    benefits: [
      {
        title: 'Where the logo sits',
        body: 'It appears in the menu bar, between the links and search, on every page that uses this navigation.',
      },
      {
        title: 'Only three spots',
        body: 'The bar holds three marks. When they are taken, the page says so and new requests wait.',
      },
      {
        title: 'A card on hover',
        body: 'The mark opens a small card with your name, one line about the product, and a Sponsored label.',
      },
      {
        title: 'Clicks stay marked',
        body: 'The link uses rel="sponsored" so the relationship is visible to people and to browsers.',
      },
    ],
    questions: [
      {
        q: 'Who sees a sponsor mark?',
        a: 'Anyone on the marketing pages. The mark sits in the same bar as the library links.',
      },
      {
        q: 'What can be sponsored?',
        a: 'A product name, a square logo, and one line. Not a banner, and not a takeover of the page.',
      },
      {
        q: 'How is the price set?',
        a: 'Each spot is a flat monthly price. You choose how many months to book, and the form shows the total.',
      },
      {
        q: 'How is the link marked?',
        a: 'It is a normal link with rel="sponsored noopener", and the hover card says Sponsored.',
      },
    ],
  },
};
