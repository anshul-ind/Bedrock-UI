export type PageEnd = { faq: boolean; cta: boolean; footer: boolean; bare: boolean };

const authPaths = new Set(['/signin', '/signup', '/forgot-password', '/profile']);

export function pageEnd(pathname: string): PageEnd {
  const path = pathname.replace(/\/$/, '') || '/';
  if (authPaths.has(path)) return { faq: false, cta: false, footer: false, bare: true };
  return { faq: path === '/', cta: true, footer: true, bare: false };
}
