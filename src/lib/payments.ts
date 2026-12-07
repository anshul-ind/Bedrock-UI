/**
 * Payment feature gate. Defaults to false (`PAYMENTS_ENABLED=false`).
 * Note: on prerendered routes (like /pricing when prerendered), Astro bakes
 * `import.meta.env.PAYMENTS_ENABLED` at build time; on SSR routes it reads runtime env.
 */
export function paymentsEnabled(): boolean {
  const raw = import.meta.env.PAYMENTS_ENABLED ?? process.env.PAYMENTS_ENABLED ?? 'false';
  return String(raw).trim().toLowerCase() === 'true';
}
