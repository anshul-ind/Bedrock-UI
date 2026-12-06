import { auth, ensureAuthReady } from './auth.server';
import { entitlementFor } from './billing';
import type { CatalogTier } from '../content/catalog';

export type AccessState = 'signed-out' | 'no-plan' | 'pro' | 'free';

export async function accessFor(request: Request, tier: CatalogTier): Promise<{ state: AccessState; pro: boolean }> {
  if (tier === 'free') return { state: 'free', pro: false };
  await ensureAuthReady();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) return { state: 'signed-out', pro: false };
  const entitlement = entitlementFor(session.user.id);
  return entitlement.pro ? { state: 'pro', pro: true } : { state: 'no-plan', pro: false };
}
