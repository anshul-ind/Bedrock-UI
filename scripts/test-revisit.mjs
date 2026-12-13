import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = process.cwd();
const port = 44322;
const baseUrl = `http://127.0.0.1:${port}`;
const chromeExe = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).find(fs.existsSync);
if (!chromeExe) throw new Error('Chrome executable not found.');
const server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'dev', '--', '--port', String(port), '--host', '127.0.0.1'], { cwd: root, env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }, stdio: 'ignore', shell: process.platform === 'win32' });
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'revisit-test-chrome-'));
const debugPort = 9239;
const chrome = spawn(chromeExe, ['--headless=new', `--remote-debugging-port=${debugPort}`, `--user-data-dir=${temp}`, '--window-size=1280,900', '--no-sandbox', '--disable-gpu-sandbox', 'about:blank'], { stdio: 'ignore' });
let socket;
const results = [];
let cycleMetrics = null;
const requests = new Set();
let maxConcurrent = 0;

async function waitFor(url, timeout = 30000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { try { if ((await fetch(url)).ok) return; } catch {} await new Promise((resolve) => setTimeout(resolve, 300)); }
  throw new Error(`Timed out waiting for ${url}`);
}
async function connect() {
  const end = Date.now() + 15000;
  while (Date.now() < end) {
    try {
      const tab = (await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()).find((entry) => entry.type === 'page');
      if (tab?.webSocketDebuggerUrl) {
        socket = new WebSocket(tab.webSocketDebuggerUrl);
        await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
        let id = 0;
        const pending = new Map();
        socket.onmessage = (event) => {
          const message = JSON.parse(event.data);
          if (message.id) {
            const waiter = pending.get(message.id);
            if (waiter) { pending.delete(message.id); message.error ? waiter.reject(new Error(message.error.message)) : waiter.resolve(message.result); }
            return;
          }
          const data = message.params;
          if (message.method === 'Network.requestWillBeSent' && data?.request.url.includes('/media/cards/')) {
            requests.add(data.requestId);
            maxConcurrent = Math.max(maxConcurrent, requests.size);
            if (cycleMetrics) cycleMetrics.started += 1;
          }
          if (message.method === 'Network.responseReceived' && data?.response.url.includes('/media/cards/')) {
            if (cycleMetrics && !data.response.fromDiskCache && !data.response.fromServiceWorker) cycleMetrics.network += 1;
          }
          if ((message.method === 'Network.loadingFinished' || message.method === 'Network.loadingFailed') && requests.delete(data?.requestId)) {
            if (cycleMetrics) cycleMetrics.maxConcurrent = Math.max(cycleMetrics.maxConcurrent, requests.size);
          }
        };
        return (method, params = {}) => new Promise((resolve, reject) => { const requestId = ++id; pending.set(requestId, { resolve, reject }); socket.send(JSON.stringify({ id: requestId, method, params })); });
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error('Could not connect to headless Chrome.');
}
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function waitForGrid(call) {
  for (let i = 0; i < 50; i += 1) {
    const result = await call('Runtime.evaluate', { returnByValue: true, expression: "document.readyState==='complete' && Boolean(document.querySelector('#catalog-grid'))" });
    if (result.result?.value) return;
    await pause(100);
  }
  throw new Error('Catalog grid did not load.');
}
async function waitForFirstTwelve(call) {
  const result = await call('Runtime.evaluate', {
    returnByValue: true,
    awaitPromise: true,
    expression: `(async()=>{
      const start=performance.now(),imgs=[...document.querySelectorAll('#catalog-grid img[data-card-image]')].slice(0,12);
      const until=Date.now()+5000;
      while(Date.now()<until&&imgs.some(img=>!img.complete||!img.naturalWidth)) await new Promise(resolve=>setTimeout(resolve,25));
      return {ms:Math.round(performance.now()-start),painted:imgs.filter(img=>img.complete&&img.naturalWidth>0).length,failed:imgs.filter(img=>img.closest('.stage-wrap')?.classList.contains('media-failed')).length};
    })()`
  });
  return result.result?.value;
}
try {
  await waitFor(baseUrl);
  const call = await connect();
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Network.enable');
  await call('Network.setCacheDisabled', { cacheDisabled: false });
  await call('Network.clearBrowserCache');
  await call('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  for (let cycle = 1; cycle <= 20; cycle += 1) {
    cycleMetrics = { started: 0, network: 0, maxConcurrent: 0 };
    let started = Date.now();
    await call('Page.navigate', { url: `${baseUrl}/components` });
    await waitForGrid(call);
    const navigationMs = Date.now() - started;
    const first = await waitForFirstTwelve(call);
    await call('Page.navigate', { url: `${baseUrl}/backgrounds` });
    await waitForGrid(call);
    cycleMetrics.network = 0;
    started = Date.now();
    await call('Page.navigate', { url: `${baseUrl}/components` });
    await waitForGrid(call);
    const revisitMs = Date.now() - started;
    const revisit = await waitForFirstTwelve(call);
    const mediaNetworkRequests = cycleMetrics.network;
    const pass = navigationMs < 1000 && first?.painted === 12 && first.ms < 2500 && revisit?.painted === 12 && revisit.ms < 600 && mediaNetworkRequests === 0 && maxConcurrent <= 4 && first.failed === 0 && revisit.failed === 0;
    results.push({ cycle, navigationMs, first12Ms: first?.ms, first12: first?.painted, revisitMs, revisit12Ms: revisit?.ms, revisit12: revisit?.painted, mediaNetworkRequests, maxConcurrent, pass });
  }
  socket.close();
} finally {
  try { if (process.platform === 'win32') execSync(`taskkill /PID ${chrome.pid} /T /F`, { stdio: 'ignore' }); else chrome.kill('SIGKILL'); } catch {}
  try { if (process.platform === 'win32') execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' }); else server.kill('SIGKILL'); } catch {}
  try { fs.rmSync(temp, { recursive: true, force: true }); } catch {}
}
const failures = results.filter((result) => !result.pass);
console.table(results);
console.log(`test:revisit — ${results.length} cycles, ${results.length - failures.length} PASS, ${failures.length} FAIL`);
process.exit(results.length === 20 && failures.length === 0 ? 0 : 1);
