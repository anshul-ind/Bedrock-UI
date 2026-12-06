/** Static pages cannot see a session. Locked UI stays locked until the client confirms /api/entitlement. */
export function getEntitlement() {
  return false;
}
