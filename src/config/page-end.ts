export type PageEnd = { faq: boolean; cta: boolean; footer: boolean; bare: boolean };

const footerOnly = { faq: false, cta: false, footer: true, bare: false };

export function pageEnd(pathname: string): PageEnd {
  const path = pathname.replace(/\/$/, '') || '/';
  if (path === '/sign-in' || path === '/signin' || path === '/sign-up' || path === '/signup' || path === '/forgot-password') {
    return { faq: false, cta: false, footer: true, bare: true };
  }
  if (path === '/account' || path === '/profile') return footerOnly;
  if (path === '/') return { faq: true, cta: true, footer: true, bare: false };
  if (path === '/faq') return { faq: false, cta: false, footer: true, bare: false };
  if (path === '/pricing') return { faq: true, cta: false, footer: true, bare: false };
  if (
    path === '/components' ||
    path.startsWith('/components/') ||
    path === '/backgrounds' ||
    path.startsWith('/backgrounds/') ||
    path === '/how-it-works' ||
    path === '/sponsor'
  ) {
    return footerOnly;
  }
  return { faq: false, cta: true, footer: true, bare: false };
}
