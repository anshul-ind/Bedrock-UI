// The sitemap: every page worth finding in a search. Sign-in, the account
// area and the picture used for link previews are left out.
import type { APIRoute } from 'astro';
import { catalog, itemHref } from '../content/catalog';

const pages = [
  '/',
  '/pro/',
  '/mcp/',
  '/licence/',
  '/terms/',
  '/privacy/',
  '/pricing/',
  '/faq/',
  '/how-it-works/',
  '/components/',
  '/backgrounds/',
  '/contact/',
  '/refunds/',
  '/sponsor/',
];

export const GET: APIRoute = ({ site }) => {
  const paths = [...pages, ...catalog.map((item) => `${itemHref(item)}/`)];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
