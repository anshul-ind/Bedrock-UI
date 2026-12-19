import { legal } from '../config/legal';

export const site = {
  brand: legal.brand,
  wordmark: 'Bedrock',
  siteDomain: 'bedrock.example',
  supportEmail: import.meta.env.PUBLIC_SUPPORT_EMAIL ?? legal.email,
  legalUpdated: legal.legalUpdated,
  socials: [
    { name: 'Instagram', href: '' },
    { name: 'X', href: '' },
    { name: 'YouTube', href: '' },
    { name: 'Email', href: `mailto:${legal.email}` },
  ],
  video: null as null | { href: string; title: string; length: string },
  cta: {
    eyebrow: 'START SHIPPING TODAY',
    headline: 'Ship the',
    gradient: 'next screen.',
    sub: 'New components and prompts every week — start today.',
    fine: 'No spam. One email when fresh prompts drop.',
  },
  tagline: 'A library of animated UI components with one-prompt rebuilds. Copy, paste, launch.',
  footerNote: 'MADE FOR PEOPLE WHO SHIP',
};

export const footerColumns = [
  {
    title: 'Library',
    links: [
      { label: 'All Components', href: '/components' },
      { label: 'Backgrounds', href: '/backgrounds' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Pricing', href: '/pricing' },
      { label: 'FAQ', href: '/faq' },
      { label: 'How it works', href: '/how-it-works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Contact', href: '/contact' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Refunds & Returns', href: '/refunds' },
    ],
  },
];
