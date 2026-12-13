/**
 * Capture full-page screenshots for the round 10 visual comparison.
 *
 * Usage: node scripts/qa/screens.mjs --tag before [--url http://127.0.0.1:4328]
 * Writes docs/qa/<tag>-<route>.png for home, pricing, components, backgrounds, one detail page.
 */
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const args = process.argv.slice(2);
const tagIdx = args.indexOf('--tag');
const tag = tagIdx !== -1 ? args[tagIdx + 1] : 'snapshot';
const urlIdx = args.indexOf('--url');
const providedUrl = urlIdx !== -1 ? args[urlIdx + 1] : null;
const port = Number(process.env.SCREEN_CDP_PORT || 9231);
const outDir = path.join(ROOT, 'docs', 'qa');
fs.mkdirSync(outDir, { recursive: true });

const chromeExe = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean).find((p) => fs.existsSync(p));
if (!chromeExe) {
  console.error('scripts/qa/screens.mjs — Chrome executable not found. Set CHROME_PATH.');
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
const baseUrl = providedUrl || 'http://127.0.0.1:4328';
if (!providedUrl) {
  server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'dev', '--', '--port', '4328', '--host', '127.0.0.1'], {
    cwd: ROOT,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });
  await waitForHttp(`${baseUrl}/`);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-screens-chrome-'));
const chrome = spawn(chromeExe, [
  '--headless=new',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${userDataDir}`,
  '--window-size=1280,900',
  '--hide-scrollbars',
  '--no-sandbox',
  'about:blank',
], { stdio: 'ignore' });

async function connect() {
  const start = Date.now();
  while (Date.now() - start < 20000) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const target = list.find((t) => t.type === 'page');
      if (target?.webSocketDebuggerUrl) {
        const ws = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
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
        const call = (method, params = {}) => new Promise((res, rej) => {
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

const routes = [
  ['home', '/'],
  ['pricing', '/pricing'],
  ['components', '/components'],
  ['backgrounds', '/backgrounds'],
  ['detail', '/components/notch-toolbar'],
];

try {
  const { ws, call } = await connect();
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

  for (const [name, route] of routes) {
    await call('Page.navigate', { url: `${baseUrl}${route}` });
    await new Promise((r) => setTimeout(r, 2500));
    // Let lazy media settle, then return to the top.
    await call('Runtime.evaluate', {
      expression: `(async () => {
        const h = document.body.scrollHeight;
        for (let y = 0; y < h; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 800));
      })()`,
      awaitPromise: true,
    });
    const metrics = await call('Runtime.evaluate', {
      expression: 'JSON.stringify({ h: document.body.scrollHeight, w: document.documentElement.scrollWidth })',
      returnByValue: true,
    });
    const { h, w } = JSON.parse(metrics.result.value);
    const shot = await call('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: w, height: Math.min(h, 9000), scale: 1 },
    });
    const file = path.join(outDir, `${tag}-${name}.png`);
    fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
    console.log(`saved ${path.relative(ROOT, file)} (${w}x${Math.min(h, 9000)})`);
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
