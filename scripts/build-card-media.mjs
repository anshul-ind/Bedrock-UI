/**
 * Generate static 640x400 WebP card snapshots (< 80KB) for all live-canvas backgrounds
 * so listing and "More like this" cards never create WebGL contexts.
 *
 * Usage:
 *   npm run build:card-media
 *   node scripts/build-card-media.mjs [--force] [--url http://localhost:4321]
 *
 * Idempotent: skips slugs whose public/media/cards/<slug>.webp already exists unless --force is passed.
 */
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'media', 'cards');
fs.mkdirSync(OUT_DIR, { recursive: true });

const args = process.argv.slice(2);
const force = args.includes('--force');
const urlIdx = args.indexOf('--url');
const providedUrl = urlIdx !== -1 ? args[urlIdx + 1] : null;

// Extract all background slugs from src/data/backgrounds.ts
const bgSource = fs.readFileSync(path.join(ROOT, 'src', 'data', 'backgrounds.ts'), 'utf8');
const slugs = [...bgSource.matchAll(/slug:\s*['"]([a-z0-9-]+)['"]/g)].map((m) => m[1]);
const pending = force ? slugs : slugs.filter((s) => !fs.existsSync(path.join(OUT_DIR, `${s}.webp`)));

if (pending.length === 0) {
  console.log(`build:card-media — all ${slugs.length} card snapshots already exist in public/media/cards/.`);
  process.exit(0);
}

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
  console.error('build:card-media — Chrome executable not found. Set CHROME_PATH and re-run.');
  process.exit(1);
}

async function waitForHttp(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

let server = null;
const baseUrl = providedUrl || 'http://127.0.0.1:4325';
if (!providedUrl) {
  server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'dev', '--', '--port', '4325', '--host', '127.0.0.1'], {
    cwd: ROOT,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });
  await waitForHttp(baseUrl);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'card-media-chrome-'));
const port = 9227;
const chrome = spawn(
  chromeExe,
  [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=640,400',
    '--no-sandbox',
    '--disable-gpu-sandbox',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

async function connectCdp() {
  const start = Date.now();
  while (Date.now() - start < 15000) {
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
        ws.onmessage = (ev) => {
          const msg = JSON.parse(ev.data);
          if (msg.id && waiters.has(msg.id)) {
            const { res, rej } = waiters.get(msg.id);
            waiters.delete(msg.id);
            if (msg.error) rej(new Error(msg.error.message));
            else res(msg.result);
          }
        };
        const call = (method, params = {}) =>
          new Promise((res, rej) => {
            const reqId = ++id;
            waiters.set(reqId, { res, rej });
            ws.send(JSON.stringify({ id: reqId, method, params }));
          });
        return { ws, call };
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Could not connect to Chrome CDP');
}

try {
  const { ws, call } = await connectCdp();
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 640, height: 400, deviceScaleFactor: 1, mobile: false });

  for (const slug of pending) {
    const targetUrl = `${baseUrl}/preview/${slug}?theme=dark`;
    await call('Page.navigate', { url: targetUrl });
    await new Promise((r) => setTimeout(r, 900));
    await call('Runtime.evaluate', {
      expression: `
        document.querySelectorAll('.stage h1, .stage p').forEach(el => el.style.display = 'none');
        true;
      `,
    });
    await new Promise((r) => setTimeout(r, 200));

    let buf = null;
    for (const quality of [82, 68, 52]) {
      const { data } = await call('Page.captureScreenshot', { format: 'webp', quality });
      buf = Buffer.from(data, 'base64');
      if (buf.length <= 80 * 1024) break;
    }
    const outFile = path.join(OUT_DIR, `${slug}.webp`);
    fs.writeFileSync(outFile, buf);
    console.log(`captured ${slug}.webp (${(buf.length / 1024).toFixed(1)} KB)`);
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
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
