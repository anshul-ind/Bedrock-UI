export type FeatureState = 'yes' | 'no' | 'limit' | 'hide';

export type PricingFeature = {
  label: string;
  monthly: FeatureState;
  yearly: FeatureState;
  lifetime: FeatureState;
  bold?: boolean;
  tag?: 'NEW';
};

const monthlyWas = 39;
const monthlyPrice = 29;
const yearlyBilled = 108;
const yearlyMonthly = 9;
const yearlyCompare = monthlyPrice * 12;
const lifetimeWas = 299;
const lifetimePrice = 239;

const percent = (now: number, was: number) => Math.round((1 - now / was) * 100);

export const pricing = {
  eyebrow: 'Pricing',
  titleLead: 'One library.',
  titleAccent: 'Pick your pace.',
  sub: 'Every component and its rebuild prompt is on every plan. The wider 3D collection is included with Yearly and Lifetime.',
  plans: [
    {
      id: 'monthly',
      name: 'Monthly',
      tone: 'neutral' as const,
      badge: `${percent(monthlyPrice, monthlyWas)}% off`,
      badgeTone: 'dark' as const,
      sub: 'Fair use: 10 premium templates copy / week',
      was: monthlyWas,
      price: monthlyPrice,
      unit: '',
      billed: '',
      fine: `Renews at $${monthlyPrice} every month · cancel anytime`,
    },
    {
      id: 'yearly',
      name: 'Yearly',
      tone: 'blue' as const,
      badge: `Save ${percent(yearlyBilled, yearlyCompare)}%`,
      badgeTone: 'teal' as const,
      sub: 'Unlimited prompts, access for a year',
      was: null as number | null,
      price: yearlyMonthly,
      unit: '/mo',
      billed: `Billed $${yearlyBilled} yearly`,
      fine: 'Renews every 12 months · cancel anytime',
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      tone: 'amber' as const,
      badge: `${percent(lifetimePrice, lifetimeWas)}% off`,
      badgeTone: 'amber' as const,
      popular: 'Most Popular',
      sub: 'Unlimited prompts, access for lifetime',
      was: lifetimeWas,
      price: lifetimePrice,
      unit: '',
      billed: '',
      fine: 'One-time payment · never expires, nothing recurs',
    },
  ],
};

/** CONFIRM: does Sutrix really offer this? Amounts and flags are from the reference, not a Sutrix contract. */
export const pricingFeatures: PricingFeature[] = [
  { label: 'Fair use: 10 premium templates copy / week', monthly: 'limit', yearly: 'hide', lifetime: 'hide' },
  { label: 'Unlimited premium templates', monthly: 'hide', yearly: 'yes', lifetime: 'yes', bold: true },
  { label: '3D templates, components & scenes', monthly: 'no', yearly: 'yes', lifetime: 'yes' },
  { label: 'UI screens — full app dashboards & consoles', monthly: 'no', yearly: 'yes', lifetime: 'yes' },
  { label: 'Animated shader backgrounds — MP4, stills & code', monthly: 'no', yearly: 'yes', lifetime: 'yes', tag: 'NEW' },
  { label: 'MCP for Claude, Cursor & Codex', monthly: 'no', yearly: 'yes', lifetime: 'yes', tag: 'NEW' },
  { label: 'Every template in the core library', monthly: 'yes', yearly: 'yes', lifetime: 'yes' },
  { label: 'Full source code included', monthly: 'yes', yearly: 'yes', lifetime: 'yes' },
  { label: 'Personal & client use license', monthly: 'yes', yearly: 'yes', lifetime: 'yes' },
  { label: 'New templates every week', monthly: 'yes', yearly: 'yes', lifetime: 'yes' },
];
