import { legal } from '../config/legal';

// Site-wide links and facts. Change these in one place.
export const site = {
  name: legal.brand,
  tagline: 'A library of animated UI components with one-prompt rebuilds.',
  proUrl: import.meta.env.PUBLIC_PRO_URL ?? '/pricing',
  proPrice: '$150',
  proFullPrice: '$449',
  proCheckoutOpen: true,
  apiUrl: import.meta.env.PUBLIC_API_URL ?? '',
  billingUrl: '',
  githubUrl: '',
  established: 'Est. 2026',
  company: {
    name: legal.brand,
    registeredIn: legal.country,
    address: legal.country,
  },
  contactEmail: legal.email,
  sponsors: [] as { name: string; line: string; href: string; logo: string }[],
  analyticsId: 'd4711a65-d525-436e-afad-f2bea9096b2a',
  legalUpdated: legal.legalUpdated,
};
