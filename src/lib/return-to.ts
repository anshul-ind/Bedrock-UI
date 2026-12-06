import { catalog } from '../content/catalog';

const plans = new Set(['monthly', 'yearly', 'lifetime']);

/** A same-site path. Rejects protocol-relative and scheme URLs. */
export function safeNext(value: string | null | undefined): string {
  if (!value) return '/';
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\') || value.includes('://')) return '/';
  return value;
}

export function safePlan(value: string | null | undefined): 'monthly' | 'yearly' | 'lifetime' | null {
  return value && plans.has(value) ? (value as 'monthly' | 'yearly' | 'lifetime') : null;
}

export function safeFrom(value: string | null | undefined): string | null {
  if (!value) return null;
  return catalog.some((item) => item.slug === value) ? value : null;
}

export function callbackPath(next: string, plan: string | null, from: string | null): string {
  const url = new URL(safeNext(next), 'http://localhost');
  if (plan) url.searchParams.set('plan', plan);
  if (from) url.searchParams.set('from', from);
  return `${url.pathname}${url.search}`;
}
