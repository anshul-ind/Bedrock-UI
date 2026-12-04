// Site-wide links and facts. Change these in one place.
export const site = {
  name: 'Sutrix UI',
  tagline: 'A library of animated UI components with one-prompt rebuilds.',
  // Where Pro access is sold. For now this is the /pro/ page of this site, so it
  // works locally. When pro.designs.here is live, set PUBLIC_PRO_URL to it
  // (in a .env file or the host's settings) and every link follows.
  proUrl: import.meta.env.PUBLIC_PRO_URL ?? '/pro/',
  // Pro pricing. Pre-purchase is the price now; it goes up to the full price later.
  proPrice: '$100',
  proFullPrice: '$200',
  // Whether Pro can be bought. The button goes to the API's /checkout, which opens
  // a Dodo Payments checkout page. Set to false to show "Checkout opens soon".
  proCheckoutOpen: true,
  // The sign-in API (the separate designs.here-api project). Locally that runs on
  // port 8787; for the live site set PUBLIC_API_URL if it is not api.designs.here.
  apiUrl: import.meta.env.PUBLIC_API_URL ?? (import.meta.env.DEV ? 'http://localhost:8787' : 'https://api.designs.here'),
  // Where members manage payment details and receipts (the payment provider's
  // customer portal). While empty, the dashboard says billing opens with checkout.
  billingUrl: '',
  githubUrl: 'https://github.com/designs-here/designs.here',
  established: 'Est. 2026',
  // The company behind designs.here, as it appears in the terms and privacy pages.
  company: {
    name: 'ServerOS Cloud Ltd',
    registeredIn: 'England and Wales',
    number: '17395853',
    address: '71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom',
  },
  // Where legal and privacy questions go. Shown on the terms and privacy pages.
  contactEmail: 'hello@designs.here',
  // Sponsors shown on every design page. Add real ones here, for example:
  // { name: 'Acme', line: 'What they do in a few words', href: 'https://acme.com', logo: '/sponsors/acme.svg' }
  sponsors: [] as { name: string; line: string; href: string; logo: string }[],
  // Databuddy analytics (databuddy.cc). Only loaded for visitors who allow it. Empty turns it off.
  analyticsId: 'd4711a65-d525-436e-afad-f2bea9096b2a',
  // The date shown as "Last updated" on the terms and privacy pages.
  legalUpdated: '29 November 2026',
};
