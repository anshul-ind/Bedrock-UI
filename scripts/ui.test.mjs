import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

test('T1 preview uses 62vh stage and a 16:10 centred frame', async () => {
  const detail = await read('src/components/catalog/CatalogDetail.astro');
  assert.match(detail, /height:\s*clamp\(420px,\s*62vh,/);
  assert.match(detail, /aspect-ratio:\s*16\s*\/\s*10/);
  assert.match(detail, /deviceFrame\.style\.left\s*=\s*'50%'/);
  assert.match(detail, /translate\(-50%,\s*-50%\)/);
});

test('T2 live swatches send vars and preview receives vars', async () => {
  const detail = await read('src/components/catalog/CatalogDetail.astro');
  const preview = await read('src/pages/preview/[slug].astro');
  const stage = await read('src/components/Stage.astro');
  assert.match(detail, /type:\s*'vars'/);
  assert.match(detail, /postToIframe\(\{ type:\s*'vars'/);
  assert.match(preview, /msg\.type\s*===\s*'vars'/);
  assert.match(stage, /--c-(?:bg|accent|ink)/);
});

test('T3 detail layout and overflow safeguards exist', async () => {
  const detail = await read('src/components/catalog/CatalogDetail.astro');
  assert.match(detail, /240px\s+minmax\(0,\s*1fr\)\s+minmax\(320px,\s*340px\)/);
  assert.match(detail, /min-width:\s*0/);
  assert.match(detail, /overflow-wrap:\s*anywhere/);
  assert.match(detail, /flex-wrap:\s*wrap/);
});

test('T4 breadcrumb, code lock and catalogue count are wired', async () => {
  const detail = await read('src/components/catalog/CatalogDetail.astro');
  const index = await read('src/components/catalog/CatalogIndex.astro');
  assert.match(detail, /aria-current="page"/);
  assert.match(detail, /Source code is part of Pro/);
  assert.match(detail, /See plans/);
  assert.match(index, /const allCount = items\.length/);
  assert.match(index, /\{allCount\}/);
});

test('T5 recommendations and T6 catalogue loading safeguards exist', async () => {
  const detail = await read('src/components/catalog/CatalogDetail.astro');
  const card = await read('src/components/catalog/CatalogCard.astro');
  assert.match(detail, /More like this/);
  assert.match(detail, /\.slice\(0, 9\)/);
  assert.match(card, /preload="metadata"/);
  assert.match(card, /playing\.size >= 6/);
  assert.match(card, /IntersectionObserver/);
  assert.match(card, /clip-toggle/);
});

test('T7 theme toggle and sign-in sentence-case copy exist', async () => {
  const nav = await read('src/components/landing/Nav.astro');
  const css = await read('src/styles/site.css');
  const signIn = await read('src/pages/sign-in.astro');
  assert.match(nav, /theme-toggle/);
  assert.match(nav, /matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
  assert.match(css, /:root\[data-theme='light'\]/);
  assert.match(signIn, /Sign in first so your plan is saved to your account/);
});
