import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = process.cwd(), port = 44324, debugPort = 9241, base = `http://127.0.0.1:${port}`;
const chromeExe = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).find(fs.existsSync);
if (!chromeExe) throw new Error('Chrome executable not found.');
const server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'dev', '--', '--port', String(port), '--host', '127.0.0.1'], { cwd: root, env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }, stdio: 'ignore', shell: process.platform === 'win32' });
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'detail-test-chrome-'));
const chrome = spawn(chromeExe, ['--headless=new', `--remote-debugging-port=${debugPort}`, `--user-data-dir=${temp}`, '--no-sandbox', '--disable-gpu-sandbox', 'about:blank'], { stdio: 'ignore' });
let socket;
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
try {
  const until = Date.now() + 30000;
  while (Date.now() < until) { try { if ((await fetch(base)).ok) break; } catch {} await pause(250); }
  let tab;
  for (let i = 0; i < 50; i++) { try { tab = (await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()).find((entry) => entry.type === 'page'); if (tab) break; } catch {} await pause(200); }
  socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0; const pending = new Map();
  socket.onmessage = (event) => { const message = JSON.parse(event.data), waiter = pending.get(message.id); if (waiter) { pending.delete(message.id); waiter(message); } };
  const call = (method, params = {}) => new Promise((resolve) => { const requestId = ++id; pending.set(requestId, resolve); socket.send(JSON.stringify({ id: requestId, method, params })); });
  await call('Page.enable'); await call('Runtime.enable');
  const routes = ['/components/kinetic-reel', '/components/pill-trail', '/components/button', '/components/toggle', '/components/receipt', '/components/feature-grid', '/components/template-ai-search', '/components/email-dither', '/components/glowcap', '/components/aurora-green-glow'];
  const results = [];
  for (const width of [1920, 1280]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    const items = [];
    for (const route of routes) {
      await call('Page.navigate', { url: base + route }); await pause(600);
      const response = await call('Runtime.evaluate', { returnByValue: true, expression: `(() => { const layout=document.querySelector('.detail .layout'),stage=document.querySelector('.stage-card'),side=document.querySelector('.side-panel'),preview=document.querySelector('.preview-body'),bar=document.querySelector('.stage-bar'); if(!layout||!side)return {missing:true}; const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}; return {columns:getComputedStyle(layout).gridTemplateColumns.split(' ').map(parseFloat),layout:rect(layout),stage:rect(stage),side:rect(side),preview:rect(preview),bar:rect(bar),minwidth:[...layout.children].every(x=>getComputedStyle(x).minWidth==='0px'),row:getComputedStyle(bar).flexWrap,video:stage.dataset.videoPreview}; })()` });
      items.push({ route, ...(response.result?.result?.value ?? response.result?.value) });
    }
    const baseline = items[0], stageWidth = width - 48 - 240 - 340 - 48;
    for (const item of items) item.pass = !item.missing && item.columns?.length === 3 && item.columns[0] === 240 && Math.abs(item.columns[1] - stageWidth) <= 1 && item.columns[2] >= 320 && item.columns[2] <= 340 && item.minwidth && item.row === 'nowrap' && Math.abs(item.stage[2] - baseline.stage[2]) <= 1 && Math.abs(item.side[2] - baseline.side[2]) <= 1 && Math.abs(item.preview[3] - baseline.preview[3]) <= 1;
    results.push({ width, items });
  }
  console.log(JSON.stringify(results, null, 2));
  if (results.some((group) => group.items.some((item) => !item.pass))) process.exitCode = 1;
} finally {
  socket?.close();
  try { execSync(`taskkill /PID ${chrome.pid} /T /F`, { stdio: 'ignore' }); } catch {}
  try { execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' }); } catch {}
  try { fs.rmSync(temp, { recursive: true, force: true }); } catch {}
}
