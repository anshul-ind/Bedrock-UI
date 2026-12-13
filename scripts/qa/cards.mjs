/**
 * QA for card loading: 20 cycles of /components -> scroll -> detail -> back -> /backgrounds -> back.
 *
 * Records per cycle:
 *  - document response time (ms)
 *  - max concurrent /media requests
 *  - media bytes + requests for the first view
 *  - skeleton/fallback cards 3s after they become visible
 *  - label/preview alignment mismatches and row-top mismatches
 *  - console errors, failed or cancelled media requests
 *  - revisit media requests (must be 0 after the first visit)
 *  - time until the first 12 card images are painted
 *
 * Usage: node scripts/qa/cards.mjs [--cycles 20] [--out before|after] [--url http://127.0.0.1:4327]
 */
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const args = process.argv.slice(2);
const cyclesIdx = args.indexOf('--cycles');
const CYCLES = cyclesIdx !== -1 ? Number(args[cyclesIdx + 1]) : 20;
const outIdx = args.indexOf('--out');
const outTag = outIdx !== -1 ? args[outIdx + 1] : 'report';
const urlIdx = args.indexOf('--url');
const providedUrl = urlIdx !== -1 ? args[urlIdx + 1] : null;
const port = Number(process.env.QA_CDP_PORT || 9229);

const chromePaths = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chromeExe = chromePaths.find((p) => fs.existsSync(p));
if (!chromeExe) {
  console.error('scripts/qa/cards.mjs — Chrome executable not found. Set CHROME_PATH.');
  process.exit(1);
}

async function waitForHttp(url, timeoutMs = 60000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

let server = null;
const baseUrl = providedUrl || 'http://127.0.0.1:4327';
if (!providedUrl) {
  server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'dev', '--', '--port', '4327', '--host', '127.0.0.1'], {
    cwd: ROOT,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });
  await waitForHttp(`${baseUrl}/components`);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-cards-chrome-'));
const chrome = spawn(
  chromeExe,
  [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=1280,800',
    '--no-sandbox',
    '--disable-gpu-sandbox',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

async function connectCdp() {
  const start = Date.now();
  while (Date.now() - start < 20000) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const target = list.find((t) => t.type === 'page');
      if (target?.webSocketDebuggerUrl) {
        const ws = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((res, rej) => {
          ws.onopen = res;
          ws.onerror = rej;
        });
        let id = 0;
        const waiters = new Map();
        const listeners = new Map();
        ws.onmessage = (ev) => {
          const msg = JSON.parse(ev.data);
          if (msg.id && waiters.has(msg.id)) {
            const { res, rej } = waiters.get(msg.id);
            waiters.delete(msg.id);
            if (msg.error) rej(new Error(msg.error.message));
            else res(msg.result);
          } else if (msg.method && listeners.has(msg.method)) {
            for (const fn of listeners.get(msg.method)) fn(msg.params);
          }
        };
        const call = (method, params = {}) =>
          new Promise((res, rej) => {
            const reqId = ++id;
            waiters.set(reqId, { res, rej });
            ws.send(JSON.stringify({ id: reqId, method, params }));
          });
        const on = (method, fn) => {
          if (!listeners.has(method)) listeners.set(method, []);
          listeners.get(method).push(fn);
        };
        return { ws, call, on };
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Could not connect to Chrome CDP');
}

const isMedia = (url) => /\/media\/|\/blocks\//.test(url);
const cycleMetrics = [];
const consoleErrors = new Set();
const failedOrCancelled = new Set();
const seenFiles = new Map();

try {
  const { ws, call, on } = await connectCdp();
  await call('Page.enable');
  await call('Network.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });

  let inFlight = new Set();
  let maxConcurrent = 0;
  let mediaBytes = 0;
  let mediaRequests = 0;
  let cachedMedia = new Set();
  let docStart = 0;
  let docResponseMs = 0;
  const reqInfo = new Map();

  const resetPhase = () => {
    inFlight = new Set();
    maxConcurrent = 0;
    mediaBytes = 0;
    mediaRequests = 0;
    cachedMedia = new Set();
    docResponseMs = 0;
    reqInfo.clear();
  };

  on('Network.requestWillBeSent', (p) => {
    reqInfo.set(p.requestId, { url: p.request.url, type: p.type, cacheHit: false });
    if (p.type === 'Document') docStart = Date.now();
    if (isMedia(p.request.url)) {
      mediaRequests += 1;
      inFlight.add(p.requestId);
      maxConcurrent = Math.max(maxConcurrent, inFlight.size);
    }
  });

  on('Network.requestServedFromCache', (p) => {
    const info = reqInfo.get(p.requestId);
    if (info) info.cacheHit = true;
    cachedMedia.add(p.requestId);
  });

  on('Network.responseReceived', (p) => {
    if (p.type === 'Document' && docStart) {
      docResponseMs = Date.now() - docStart;
      docStart = 0;
    }
    const info = reqInfo.get(p.requestId);
    if (info) {
      if (p.response.fromDiskCache || p.response.fromMemoryCache || p.response.fromPrefetchCache) info.cacheHit = true;
      if (p.response.status >= 400) failedOrCancelled.add(`${p.response.status} ${p.response.url}`);
    }
  });

  on('Network.loadingFinished', (p) => {
    inFlight.delete(p.requestId);
    const info = reqInfo.get(p.requestId);
    if (!info || !isMedia(info.url)) return;
    if (info.cacheHit || cachedMedia.has(p.requestId)) return;
    mediaBytes += p.encodedDataLength || 0;
    try {
      const pathname = new URL(info.url).pathname;
      const diskPath = path.join(ROOT, 'public', pathname.replace(/^\//, ''));
      if (fs.existsSync(diskPath)) seenFiles.set(pathname, fs.statSync(diskPath).size);
    } catch {}
  });

  on('Network.loadingFailed', (p) => {
    inFlight.delete(p.requestId);
    const info = reqInfo.get(p.requestId);
    if (info && isMedia(info.url)) failedOrCancelled.add(`${p.canceled ? 'CANCELED' : p.errorText} ${info.url}`);
  });

  on('Runtime.consoleAPICalled', (p) => {
    if (p.type === 'error') consoleErrors.add(p.args.map((a) => a.value ?? a.description ?? '').join(' '));
  });
  on('Runtime.exceptionThrown', (p) => {
    consoleErrors.add(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'exception');
  });

  const evaluate = async (expression) => {
    const out = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    return out.result?.value;
  };

  const firstPaintMs = async (target = 12, timeout = 8000) => {
    const start = Date.now();
    for (;;) {
      const painted = await evaluate(`[...document.querySelectorAll('.catalog-card img')]
        .filter((img) => img.complete && img.naturalWidth > 0).length`);
      if (painted >= target) return Date.now() - start;
      if (Date.now() - start > timeout) return -1;
      await new Promise((r) => setTimeout(r, 50));
    }
  };

  const scrollThrough = async () => {
    const totalH = (await evaluate('document.body.scrollHeight')) || 2000;
    for (let y = 0; y <= totalH; y += 600) {
      await evaluate(`window.scrollTo(0, ${y})`);
      await new Promise((r) => setTimeout(r, 60));
    }
    await evaluate('window.scrollTo(0, 0)');
  };

  const inspect = async () => {
    return evaluate(`(() => {
      const cards = [...document.querySelectorAll('.catalog-card')];
      let notLoaded = 0;
      let alignErr = 0;
      for (const card of cards) {
        const preview = card.querySelector('.stage-wrap, .card-preview');
        const label = card.querySelector('.card-meta, .card-label');
        if (preview && label) {
          const a = preview.getBoundingClientRect();
          const b = label.getBoundingClientRect();
          if (a.width > 0 && b.width > 0 && Math.abs(a.left - b.left) > 1) alignErr += 1;
        }
        const img = card.querySelector('img');
        const fallbackVisible = card.querySelector('.media-fallback:not([hidden])');
        if (!img || !img.complete || img.naturalWidth === 0 || fallbackVisible) notLoaded += 1;
      }
      const rows = new Map();
      let rowTopErr = 0;
      for (const card of cards) {
        const r = card.getBoundingClientRect();
        if (r.width === 0) continue;
        const key = Math.round(r.top);
        if (rows.has(key)) {
          const first = rows.get(key);
          if (Math.abs(first.height - r.height) > 1 && Math.abs(first.bottom - r.bottom) > 1) rowTopErr += 1;
        } else rows.set(key, r);
      }
      return {
        total: cards.length,
        notLoaded,
        alignErr,
        rowTopErr,
        videos: document.querySelectorAll('.catalog-card video').length,
        canvases: document.querySelectorAll('.catalog-card canvas').length,
        images: document.querySelectorAll('.catalog-card img').length,
      };
    })()`);
  };

  for (let c = 1; c <= CYCLES; c++) {
    resetPhase();
    await call('Page.navigate', { url: `${baseUrl}/components` });
    await new Promise((r) => setTimeout(r, 200));
    const paintMs = await firstPaintMs();
    await scrollThrough();
    // Only count cards that are now on screen; give them 3s.
    await new Promise((r) => setTimeout(r, 3000));
    const comp = await inspect();
    const compDocMs = docResponseMs;
    const compConcurrent = maxConcurrent;
    const compBytes = mediaBytes;
    const compReqs = mediaRequests;

    await evaluate(`document.querySelector('.catalog-card a, a.catalog-card')?.click()`);
    await new Promise((r) => setTimeout(r, 700));
    await evaluate('history.back()');
    await new Promise((r) => setTimeout(r, 600));

    resetPhase();
    await call('Page.navigate', { url: `${baseUrl}/backgrounds` });
    await new Promise((r) => setTimeout(r, 200));
    await scrollThrough();
    await new Promise((r) => setTimeout(r, 3000));
    const bg = await inspect();
    const bgDocMs = docResponseMs;

    // Revisit /components: after the first visit this must hit cache.
    resetPhase();
    await call('Page.navigate', { url: `${baseUrl}/components` });
    await new Promise((r) => setTimeout(r, 1500));
    const revisit = { reqs: mediaRequests, bytes: mediaBytes, docMs: docResponseMs };

    const row = {
      cycle: c,
      compDocMs,
      bgDocMs,
      revisitDocMs: revisit.docMs,
      maxConcurrent: compConcurrent,
      compMediaReqs: compReqs,
      compMediaKB: Math.round(compBytes / 1024),
      revisitMediaReqs: revisit.reqs,
      revisitMediaKB: Math.round(revisit.bytes / 1024),
      compNotLoaded: comp.notLoaded,
      bgNotLoaded: bg.notLoaded,
      alignErr: comp.alignErr + bg.alignErr,
      rowTopErr: comp.rowTopErr + bg.rowTopErr,
      videosInCards: comp.videos + bg.videos,
      canvasesInCards: comp.canvases + bg.canvases,
      first12PaintMs: paintMs,
    };
    cycleMetrics.push(row);
    console.log(`Cycle ${c}/${CYCLES}:`, JSON.stringify(row));
  }

  ws.close();
} finally {
  try {
    if (process.platform === 'win32') execSync(`taskkill /PID ${chrome.pid} /T /F`, { stdio: 'ignore' });
    else chrome.kill('SIGKILL');
  } catch {}
  if (server) {
    try {
      if (process.platform === 'win32') execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' });
      else server.kill('SIGKILL');
    } catch {}
  }
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch {}
}

const max = (key) => Math.max(...cycleMetrics.map((m) => m[key]), 0);
const sum = (key) => cycleMetrics.reduce((s, m) => s + (m[key] || 0), 0);

const largest20 = [...seenFiles.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 20)
  .map(([file, bytes]) => ({ file, sizeKB: +(bytes / 1024).toFixed(1) }));

const report = {
  cycles: CYCLES,
  maxDocMs: max('compDocMs'),
  maxBgDocMs: max('bgDocMs'),
  maxRevisitDocMs: max('revisitDocMs'),
  maxConcurrentMedia: max('maxConcurrent'),
  maxFirstViewMediaKB: max('compMediaKB'),
  maxFirst12PaintMs: max('first12PaintMs'),
  totalNotLoaded3s: sum('compNotLoaded') + sum('bgNotLoaded'),
  totalAlignErr: sum('alignErr'),
  totalRowTopErr: sum('rowTopErr'),
  totalRevisitMediaReqs: sum('revisitMediaReqs'),
  videosInCards: max('videosInCards'),
  canvasesInCards: max('canvasesInCards'),
  consoleErrors: [...consoleErrors],
  failedOrCancelled: [...failedOrCancelled],
  largest20,
  cycleMetrics,
};

const outPath = path.join(ROOT, 'scripts', 'qa', `cards-${outTag}.json`);
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
console.log('\nSaved', outPath);
console.log('Summary:', {
  maxDocMs: report.maxDocMs,
  maxConcurrentMedia: report.maxConcurrentMedia,
  maxFirstViewMediaKB: report.maxFirstViewMediaKB,
  totalNotLoaded3s: report.totalNotLoaded3s,
  totalRevisitMediaReqs: report.totalRevisitMediaReqs,
  totalAlignErr: report.totalAlignErr,
  consoleErrors: report.consoleErrors.length,
});
console.log('Top 20 largest media files seen:');
console.table(largest20);
