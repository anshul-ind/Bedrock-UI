import type { CatalogTier } from '../content/catalog';
import { auth, ensureAuthReady } from './auth.server';
import { entitlementFor } from './billing';

export type AccessPolicy = {
  preview: 'all';
  prompt: 'all' | 'pro';
  code: 'pro';
};

/** Central access matrix for catalog items. */
export const ACCESS_RULES: Record<CatalogTier, AccessPolicy> = {
  free: {
    preview: 'all',
    prompt: 'all',
    code: 'pro',
  },
  pro: {
    preview: 'all',
    prompt: 'pro',
    code: 'pro',
  },
};

export function canAccessPrompt(tier: CatalogTier, isProUser: boolean): boolean {
  return ACCESS_RULES[tier].prompt === 'all' || isProUser;
}

export function canAccessCode(_tier: CatalogTier, isProUser: boolean): boolean {
  return isProUser;
}

export async function accessFor(request: Request, tier: CatalogTier) {
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  const pro = session?.user ? entitlementFor(session.user.id).pro : false;
  return {
    signedIn: Boolean(session?.user),
    pro,
    state: pro ? 'pro' : tier === 'pro' ? 'locked' : 'free',
    canPrompt: canAccessPrompt(tier, pro),
    canCode: canAccessCode(tier, pro),
  };
}
