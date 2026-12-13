/**
 * Payment feature gate. Defaults to false (`PAYMENTS_ENABLED=false`).
 * SSR routes prefer runtime env so an operator can configure payments at deploy time.
 */
export function paymentsEnabled(): boolean {
  const raw = process.env.PAYMENTS_ENABLED ?? import.meta.env.PAYMENTS_ENABLED ?? 'false';
  return String(raw).trim().toLowerCase() === 'true';
}
