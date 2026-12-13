import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = process.cwd();
const port = 44321;
const baseUrl = `http://127.0.0.1:${port}`;
const chromeExe = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).find(fs.existsSync);
if (!chromeExe) throw new Error('Chrome executable not found.');
const server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'dev', '--', '--port', String(port), '--host', '127.0.0.1'], { cwd: root, env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }, stdio: 'ignore', shell: process.platform === 'win32' });
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'layout-test-chrome-'));
const debugPort = 9238;
const chrome = spawn(chromeExe, ['--headless=new', `--remote-debugging-port=${debugPort}`, `--user-data-dir=${temp}`, '--window-size=1280,800', '--no-sandbox', '--disable-gpu-sandbox', 'about:blank'], { stdio: 'ignore' });
let socket;
async function waitFor(url, timeout = 30000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { try { const response = await fetch(url); if (response.ok) return; } catch {} await new Promise((resolve) => setTimeout(resolve, 300)); }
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
        socket.onmessage = (event) => { const message = JSON.parse(event.data); const waiter = pending.get(message.id); if (!waiter) return; pending.delete(message.id); message.error ? waiter.reject(new Error(message.error.message)) : waiter.resolve(message.result); };
        return (method, params = {}) => new Promise((resolve, reject) => { const requestId = ++id; pending.set(requestId, { resolve, reject }); socket.send(JSON.stringify({ id: requestId, method, params })); });
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error('Could not connect to headless Chrome.');
}
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function waitForGrid(call) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const result = await call('Runtime.evaluate', { returnByValue: true, expression: "document.readyState==='complete' && Boolean(document.querySelector('#catalog-grid'))" });
    if (result.result?.value) return;
    await pause(100);
  }
  throw new Error('Catalog grid did not load.');
}
const widths = [1920, 1280, 1024, 768, 360];
const categoryRoutes = ['Actions','Controls','Forms','Status','Blocks','Text','Cursors','Cards & Tickets','Emails','Templates','Backgrounds'];
const results = [];
try {
  await waitFor(baseUrl);
  const call = await connect();
  await call('Page.enable');
  await call('Runtime.enable');
  for (const width of widths) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: width < 500 ? 780 : 900, deviceScaleFactor: 1, mobile: width < 768 });
    await call('Page.navigate', { url: `${baseUrl}/components` });
    await waitForGrid(call);
    await pause(150);
    const groups = ['', ...categoryRoutes];
    for (const group of groups) {
      if (group) {
        await call('Runtime.evaluate', { expression: `document.querySelectorAll('aside button[data-group]').forEach(button=>{ if(button.dataset.group===${JSON.stringify(group)}) button.click() })` });
        await pause(80);
      }
      const measured = await call('Runtime.evaluate', { returnByValue: true, expression: `(() => {
        const grid = document.querySelector('#catalog-grid');
        const items = [...(grid?.children || [])].filter(item => !item.hidden);
        const style = getComputedStyle(grid);
        const columns = style.gridTemplateColumns.split(/\\s+/).filter(Boolean).length;
        const expected = innerWidth >= 640 ? 2 : 1;
        const rects = items.map(item => item.getBoundingClientRect());
        const row = rects.slice(0, expected);
        const sameTop = row.length < 2 || row.every(rect => Math.abs(rect.top - row[0].top) < 1);
        const sameWidth = row.length < 2 || row.every(rect => Math.abs(rect.width - row[0].width) < 1);
        const main = document.querySelector('.frame > div:last-child');
        const gr = grid.getBoundingClientRect(), mr = main.getBoundingClientRect();
        const rules = [...document.styleSheets].flatMap(sheet => { try { return [...sheet.cssRules].map(rule => rule.cssText); } catch { return []; } });
        const hiddenScrollbarRule = rules.some(rule => /(?:^|,\\s*)(?:html|body|main)(?:[\\s.#:]|$)[^{}]*::-webkit-scrollbar[^{}]*\\{[^}]*display\\s*:\\s*none/i.test(rule));
        const htmlStyle = getComputedStyle(document.documentElement), bodyStyle = getComputedStyle(document.body);
        const checks = {
          documentScrolls: document.documentElement.scrollHeight > document.documentElement.clientHeight,
          overflowY: htmlStyle.overflowY !== 'hidden' && bodyStyle.overflowY !== 'hidden',
          scrollbar: htmlStyle.scrollbarWidth !== 'none' && !hiddenScrollbarRule,
          columns: columns === expected,
          rowsAligned: sameTop && sameWidth && row.length === Math.min(expected, items.length),
          gridInsideMain: gr.left >= mr.left - 1 && gr.right <= mr.right + 1,
          noHorizontalOverflow: document.documentElement.scrollWidth <= document.documentElement.clientWidth,
        };
        return { checks, columns, expected, visible: items.length, rowWidths: row.map(rect => Math.round(rect.width)), scroll: document.documentElement.scrollHeight > document.documentElement.clientHeight, scrollbarWidth: htmlStyle.scrollbarWidth, overflow: htmlStyle.overflowY+'/'+bodyStyle.overflowY, noHorizontalOverflow: checks.noHorizontalOverflow };
      })()` });
      const details = measured.result?.result?.value ?? measured.result?.value;
      if (!details) throw new Error(measured.exceptionDetails?.text ?? 'Could not measure catalog layout.');
      results.push({ width, group: group || 'All', ...details, pass: details && Object.values(details.checks).every(Boolean) });
    }
    await call('Page.navigate', { url: `${baseUrl}/backgrounds` });
    await waitForGrid(call);
    const backgrounds = await call('Runtime.evaluate', { returnByValue: true, expression: `(() => {
      const grid=document.querySelector('#catalog-grid'),items=[...grid.children].filter(item=>!item.hidden),style=getComputedStyle(grid),columns=style.gridTemplateColumns.split(/\\s+/).filter(Boolean).length;
      const expected=innerWidth>=640?2:1, rects=items.map(item=>item.getBoundingClientRect()),row=rects.slice(0,expected),main=document.querySelector('.frame > div:last-child'),gr=grid.getBoundingClientRect(),mr=main.getBoundingClientRect(),html=getComputedStyle(document.documentElement),body=getComputedStyle(document.body);
      const checks={documentScrolls:document.documentElement.scrollHeight>document.documentElement.clientHeight,overflowY:html.overflowY!=='hidden'&&body.overflowY!=='hidden',scrollbar:html.scrollbarWidth!=='none',columns:columns===expected,rowsAligned:row.length===Math.min(expected,items.length)&&row.length<2||row.every(rect=>Math.abs(rect.top-row[0].top)<1)&&row.every(rect=>Math.abs(rect.width-row[0].width)<1),gridInsideMain:gr.left>=mr.left-1&&gr.right<=mr.right+1,noHorizontalOverflow:document.documentElement.scrollWidth<=document.documentElement.clientWidth};
      return {checks,columns,expected,visible:items.length,scroll:checks.documentScrolls,scrollbarWidth:html.scrollbarWidth,overflow:html.overflowY+'/'+body.overflowY,noHorizontalOverflow:checks.noHorizontalOverflow};
    })()` });
    const backgroundDetails = backgrounds.result?.result?.value ?? backgrounds.result?.value;
    if (!backgroundDetails) throw new Error(backgrounds.exceptionDetails?.text ?? 'Could not measure backgrounds layout.');
    results.push({ width, group: 'Backgrounds', ...backgroundDetails, pass: Object.values(backgroundDetails.checks).every(Boolean) });
  }
  socket.close();
} finally {
  try { if (process.platform === 'win32') execSync(`taskkill /PID ${chrome.pid} /T /F`, { stdio: 'ignore' }); else chrome.kill('SIGKILL'); } catch {}
  try { if (process.platform === 'win32') execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' }); else server.kill('SIGKILL'); } catch {}
  try { fs.rmSync(temp, { recursive: true, force: true }); } catch {}
}
const failures = results.filter((result) => !result.pass);
console.log(`test:layout — ${results.length} checks, ${results.length - failures.length} PASS, ${failures.length} FAIL`);
if (failures.length) console.table(failures.map(({ width, group, checks, columns, expected, visible, rowWidths, scroll, scrollbarWidth, overflow, noHorizontalOverflow }) => ({ width, group, checks: JSON.stringify(checks), columns: `${columns}/${expected}`, visible, rowWidths: rowWidths?.join(', '), scroll, scrollbarWidth, overflow, noHorizontalOverflow })));
process.exit(failures.length ? 1 : 0);
