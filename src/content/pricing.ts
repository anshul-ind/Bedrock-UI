export type FeatureState = 'yes' | 'no' | 'limit' | 'hide';
export type PlanId = 'monthly' | 'yearly' | 'lifetime';

export type PricingFeature = {
  label: string;
  monthlyLabel?: string;
  monthly: FeatureState;
  yearly: FeatureState;
  lifetime: FeatureState;
  bold?: boolean;
  tag?: 'New';
};

export type PricingPlan = {
  id: PlanId;
  name: string;
  tone: 'neutral' | 'blue' | 'amber';
  badge: string;
  badgeTone: 'dark' | 'teal' | 'amber';
  popular?: string;
  sub: string;
  was: number | null;
  price: number;
  unit: string;
  billed: string;
  fine: string;
  kicker: string;
  per: string;
  flag: string;
  dark: boolean;
  extendsPlan: PlanId | null;
};

export const pricing = {
  eyebrow: 'Pricing',
  titleLead: 'One library.',
  titleAccent: 'Pick your pace.',
  sub: 'Prompts are free for everyone. Pro unlocks verbatim source code, component downloads, and updates.',
  cta: 'Get started →',
  includesLabel: 'Includes:',
  plans: [
    {
      id: 'monthly',
      name: 'Monthly',
      tone: 'neutral',
      badge: '34% off',
      badgeTone: 'dark',
      sub: '10 premium templates a week',
      was: 39,
      price: 19,
      unit: '/month',
      billed: '',
      fine: 'Renews monthly, cancel anytime',
      kicker: '',
      per: 'per month',
      flag: '',
      dark: false,
      extendsPlan: null,
    },
    {
      id: 'yearly',
      name: 'Yearly',
      tone: 'blue',
      badge: 'Save 69%',
      badgeTone: 'teal',
      sub: 'Unlimited prompts for a year',
      was: null,
      price: 12,
      unit: '/mo',
      billed: 'Billed $144 yearly',
      fine: 'Renews every 12 months, cancel anytime',
      kicker: '',
      per: 'per month, billed $144 yearly',
      flag: 'Save 69%',
      dark: true,
      extendsPlan: null,
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      tone: 'amber',
      badge: '33% off',
      badgeTone: 'amber',
      popular: 'Most Popular',
      sub: 'Unlimited prompts for life',
      was: 449,
      price: 150,
      unit: 'once',
      billed: '',
      fine: 'Never expires, nothing recurs',
      kicker: '',
      per: 'once',
      flag: 'Most Popular',
      dark: false,
      extendsPlan: null,
    },
  ] satisfies PricingPlan[],
};

export const pricingFeatures: PricingFeature[] = [
  {
    label: 'Unlimited premium templates',
    monthlyLabel: '10 premium templates a week',
    monthly: 'yes',
    yearly: 'yes',
    lifetime: 'yes',
    bold: true,
  },
  {
    label: '3D templates, components & scenes',
    monthlyLabel: '3D templates',
    monthly: 'no',
    yearly: 'yes',
    lifetime: 'yes',
  },
  {
    label: 'UI screens (full app dashboards & consoles)',
    monthlyLabel: 'UI screens',
    monthly: 'no',
    yearly: 'yes',
    lifetime: 'yes',
  },
  {
    label: 'Animated shader backgrounds (MP4, stills & code)',
    monthlyLabel: 'Shader backgrounds',
    monthly: 'no',
    yearly: 'yes',
    lifetime: 'yes',
    tag: 'New',
  },
  {
    label: 'MCP for Claude, Cursor & Codex',
    monthlyLabel: 'MCP',
    monthly: 'no',
    yearly: 'yes',
    lifetime: 'yes',
    tag: 'New',
  },
  {
    label: 'Every template in the core library',
    monthly: 'yes',
    yearly: 'yes',
    lifetime: 'yes',
  },
  {
    label: 'Full source code',
    monthly: 'yes',
    yearly: 'yes',
    lifetime: 'yes',
  },
  {
    label: 'Personal & client use license',
    monthlyLabel: 'Personal & client licence',
    monthly: 'yes',
    yearly: 'yes',
    lifetime: 'yes',
  },
  {
    label: 'New templates every week',
    monthlyLabel: 'New templates weekly',
    monthly: 'yes',
    yearly: 'yes',
    lifetime: 'yes',
  },
  {
    label: 'Priority support',
    monthly: 'yes',
    yearly: 'yes',
    lifetime: 'yes',
  },
];
