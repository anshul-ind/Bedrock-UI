/**
 * Automated responsive audit across all routes and viewports (320px to 1920px + 844x390 landscape).
 * Saves screenshots to docs/responsive/<route>-<width>.png and prints a pass/fail table.
 *
 * Usage:
 *   npm run audit:responsive
 *   node scripts/audit-responsive.mjs [--url http://localhost:4321] [--no-shots]
 */
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const SHOTS_DIR = path.join(ROOT, 'docs', 'responsive');
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const args = process.argv.slice(2);
const noShots = args.includes('--no-shots');
const urlIdx = args.indexOf('--url');
const providedUrl = urlIdx !== -1 ? args[urlIdx + 1] : null;

const ROUTES = [
  ['home', '/'],
  ['components', '/components'],
  ['backgrounds', '/backgrounds'],
  ['detail-component', '/components/key-chip'],
  ['detail-background', '/backgrounds/aurora'],
  ['detail-template', '/components/template-heliora-solar'],
  ['pricing', '/pricing'],
  ['how-it-works', '/how-it-works'],
  ['faq', '/faq'],
  ['sponsor', '/sponsor'],
  ['sign-in', '/sign-in'],
  ['account', '/account'],
  ['profile', '/profile'],
  ['not-found', '/this-route-does-not-exist-404'],
];

const VIEWPORTS = [
  { name: '320', w: 320, h: 640 },
  { name: '360', w: 360, h: 780 },
  { name: '390', w: 390, h: 844 },
  { name: '414', w: 414, h: 896 },
  { name: '600', w: 600, h: 900 },
  { name: '768', w: 768, h: 1024 },
  { name: '820', w: 820, h: 1180 },
  { name: '1024', w: 1024, h: 768 },
  { name: '1100', w: 1100, h: 800 },
  { name: '1280', w: 1280, h: 800 },
  { name: '1440', w: 1440, h: 900 },
  { name: '1920', w: 1920, h: 1080 },
  { name: '844x390', w: 844, h: 390 },
];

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
  console.error('audit:responsive — Chrome executable not found.');
  process.exit(1);
}

async function waitForHttp(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.status > 0) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

let server = null;
const baseUrl = providedUrl || 'http://127.0.0.1:4326';
if (!providedUrl) {
  server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'dev', '--', '--port', '4326', '--host', '127.0.0.1'], {
    cwd: ROOT,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });
  await waitForHttp(baseUrl);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'resp-audit-chrome-'));
const port = 9228;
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
  while (Date.now() - start < 15000) {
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

const results = [];
try {
  const { ws, call } = await connectCdp();
  await call('Page.enable');
  await call('Runtime.enable');

  for (const [routeName, routePath] of ROUTES) {
    for (const vp of VIEWPORTS) {
      await call('Emulation.setDeviceMetricsOverride', { width: vp.w, height: vp.h, deviceScaleFactor: 1, mobile: vp.w < 768 });
      await call('Page.navigate', { url: `${baseUrl}${routePath}` });
      await new Promise((r) => setTimeout(r, 450));

      const evalRes = await call('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const vw = window.innerWidth;
          const sw = document.documentElement.scrollWidth;
          const overflowX = sw > vw;

          const isScrollableAncestor = (el) => {
            let cur = el.parentElement;
            while (cur && cur !== document.body && cur !== document.documentElement) {
              const cs = getComputedStyle(cur);
              if (cs.overflowX === 'auto' || cs.overflowX === 'scroll' || cs.overflow === 'hidden' || cs.overflowX === 'clip') return true;
              cur = cur.parentElement;
            }
            return false;
          };

          const overflowingEls = [];
          for (const el of document.querySelectorAll('main *, header *, footer *, nav *')) {
            if (el.closest('.stage, .gallery-stage, .drawer, [hidden]')) continue;
            const cs = getComputedStyle(el);
            if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') continue;
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.right > vw + 2 && !isScrollableAncestor(el)) {
              overflowingEls.push(el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\\s+/)[0] : '') + ':' + Math.round(r.right));
              if (overflowingEls.length >= 3) break;
            }
          }

          const smallTargets = [];
          if (vw < 1100) {
            for (const el of document.querySelectorAll('a, button, input, select, textarea, [role="button"], [role="tab"]')) {
              if (el.closest('[hidden], .drawer:not(.is-open), .stage, .sr')) continue;
              const cs = getComputedStyle(el);
              if (cs.display === 'none' || cs.visibility === 'hidden') continue;
              const r = el.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              if (r.width < 43.5 || r.height < 43.5) {
                smallTargets.push(el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\\s+/)[0] : '') + '(' + Math.round(r.width) + 'x' + Math.round(r.height) + ')');
                if (smallTargets.length >= 4) break;
              }
            }
          }

          const smallInputs = [];
          if (vw < 640) {
            for (const inp of document.querySelectorAll('input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), select, textarea')) {
              if (inp.closest('[hidden], .drawer:not(.is-open)')) continue;
              const cs = getComputedStyle(inp);
              if (cs.display === 'none' || cs.visibility === 'hidden') continue;
              const fs = parseFloat(cs.fontSize);
              if (fs < 16) smallInputs.push(inp.tagName.toLowerCase() + ':' + fs + 'px');
            }
          }

          const pass = !overflowX && overflowingEls.length === 0 && smallTargets.length === 0 && smallInputs.length === 0;
          return { vw, sw, overflowX, overflowingEls, smallTargets, smallInputs, pass };
        })()`,
      });

      const res = evalRes.result?.value || { pass: false, overflowX: true, overflowingEls: ['eval-error'], smallTargets: [], smallInputs: [] };
      results.push({ route: routeName, width: vp.name, ...res });

      if (!noShots) {
        const { data } = await call('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(SHOTS_DIR, `${routeName}-${vp.name}.png`), Buffer.from(data, 'base64'));
      }
    }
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

const failures = results.filter((r) => !r.pass);
console.log(`audit:responsive — ${results.length} checks, ${results.length - failures.length} PASS, ${failures.length} FAIL`);
if (failures.length) {
  console.table(failures.map((f) => ({
    route: f.route,
    width: f.width,
    sw: `${f.sw}/${f.vw}`,
    overflow: f.overflowingEls.join(', '),
    smallTargets: f.smallTargets.join(', '),
    smallInputs: f.smallInputs.join(', '),
  })));
}
fs.writeFileSync(path.join(SHOTS_DIR, 'audit-report.json'), JSON.stringify({ total: results.length, passed: results.length - failures.length, failed: failures.length, failures }, null, 2));
process.exit(failures.length > 0 ? 1 : 0);
