import { readFile } from 'node:fs/promises';

const files = [
  'src/components/catalog/CatalogDetail.astro',
  'src/components/catalog/CatalogCard.astro',
  'src/components/catalog/CatalogIndex.astro',
  'src/components/landing/Nav.astro',
  'src/components/site/AuthCard.module.css',
  'src/pages/preview/[slug].astro',
  'src/styles/site.css',
];

const checks = [];
for (const file of files) {
  const source = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  if (/^[\t ]+$/m.test(source)) checks.push(`${file}: whitespace-only line found`);
}

for (const file of ['src/layouts/Site.astro','src/layouts/Base.astro','src/layouts/Catalog.astro','src/layouts/Landing.astro','src/layouts/Library.astro']) {
  const source = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  if (!source.includes("matchMedia('(prefers-color-scheme") && !source.includes("matchMedia('(prefers-color-scheme: light)")) {
    checks.push(`${file}: inline system theme script missing`);
  }
}

if (checks.length) {
  console.error(checks.join('\n'));
  process.exit(1);
}
console.log('UI lint checks passed.');
