import { createHash } from 'node:crypto';
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public', 'media', 'cards');
const manifestFile = path.join(root, 'src', 'content', 'card-media.manifest.json');
fs.mkdirSync(outDir, { recursive: true });
const force = process.argv.includes('--force');
const urlIndex = process.argv.indexOf('--url');
const baseUrl = urlIndex > -1 ? process.argv[urlIndex + 1] : 'http://127.0.0.1:4325';
const chromeExe = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).find(fs.existsSync);
if (!chromeExe) throw new Error('Chrome executable not found. Set CHROME_PATH.');
let server;
if (urlIndex < 0) {
  server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'dev', '--', '--port', '4325', '--host', '127.0.0.1'], { cwd: root, env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }, stdio: 'ignore', shell: process.platform === 'win32' });
  const until = Date.now() + 30000;
  while (Date.now() < until) { try { if ((await fetch(baseUrl)).ok) break; } catch {} await new Promise((resolve) => setTimeout(resolve, 400)); }
}
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'catalog-posters-'));
const port = 9237;
const chrome = spawn(chromeExe, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${temp}`, '--window-size=640,400', '--no-sandbox', '--disable-gpu-sandbox', 'about:blank'], { stdio: 'ignore' });
let socket;
try {
  let target;
  const until = Date.now() + 15000;
  while (!target && Date.now() < until) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((tab) => tab.type === 'page'); } catch {}
    if (!target) await new Promise((resolve) => setTimeout(resolve, 250));
  }
  if (!target) throw new Error('Could not connect to headless Chrome.');
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const waiters = new Map();
  socket.onmessage = (event) => { const msg = JSON.parse(event.data); if (!msg.id) return; const waiter = waiters.get(msg.id); if (!waiter) return; waiters.delete(msg.id); msg.error ? waiter.reject(new Error(msg.error.message)) : waiter.resolve(msg.result); };
  const call = (method, params = {}) => new Promise((resolve, reject) => { const requestId = ++id; waiters.set(requestId, { resolve, reject }); socket.send(JSON.stringify({ id: requestId, method, params })); });
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 640, height: 400, deviceScaleFactor: 1, mobile: false });
  const slugs = new Set();
  for (const route of ['/components', '/backgrounds']) {
    const page = await fetch(`${baseUrl}${route}`).then((response) => response.text());
    [...page.matchAll(/data-slug="([a-z0-9-]+)"/g)].forEach((match) => slugs.add(match[1]));
  }
  if (!slugs.size) throw new Error('No catalog card slugs were found; check the catalog routes.');
  const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};
  for (const slug of slugs) {
    const out = path.join(outDir, `${slug}.webp`);
    if (!force && fs.existsSync(out)) {
      const bytes = fs.readFileSync(out);
      const existing = manifest[slug] ?? {};
      const videoPath = existing.video ?? '';
      const videoFile = videoPath ? path.join(root, 'public', videoPath.replace(/^\//, '')) : '';
      const videoV = videoFile && fs.existsSync(videoFile) ? createHash('sha256').update(fs.readFileSync(videoFile)).digest('hex').slice(0, 16) : existing.videoV;
      manifest[slug] = { ...existing, poster: `/media/cards/${slug}.webp`, posterV: createHash('sha256').update(bytes).digest('hex').slice(0, 16), ...(videoPath ? { video: videoPath } : {}), ...(videoV ? { videoV } : {}) };
      continue;
    }
    const route = `${baseUrl}/preview/${slug}?theme=dark`;
    await call('Page.navigate', { url: route });
    await new Promise((resolve) => setTimeout(resolve, 700));
    if (/pill-trail|halftone-dot/.test(slug)) await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 320, y: 200 });
    await call('Runtime.evaluate', { expression: 'document.fonts?.ready.then(()=>new Promise(requestAnimationFrame))' });
    await new Promise((resolve) => setTimeout(resolve, 250));
    const { data } = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    const image = Buffer.from(data, 'base64');
    let encoded;
    for (const quality of [78, 68, 58, 48, 38, 28]) {
      encoded = await sharp(image).resize(640, 400, { fit: 'cover' }).webp({ quality, effort: 5 }).toBuffer();
      if (encoded.length <= 60 * 1024) break;
    }
    fs.writeFileSync(out, encoded);
    const hash = createHash('sha256').update(encoded).digest('hex').slice(0, 16);
    const videoSource = await call('Runtime.evaluate', { returnByValue: true, expression: "document.querySelector('video')?.getAttribute('src') || ''" });
    const videoPath = videoSource.result?.value ? new URL(videoSource.result.value, baseUrl).pathname : '';
    let videoV;
    if (videoPath) {
      const videoFile = path.join(root, 'public', videoPath.replace(/^\//, ''));
      if (fs.existsSync(videoFile)) videoV = createHash('sha256').update(fs.readFileSync(videoFile)).digest('hex').slice(0, 16);
    }
    const video = videoPath || manifest[slug]?.video;
    const resolvedVideoFile = video ? path.join(root, 'public', video.replace(/^\//, '')) : '';
    const resolvedVideoV = resolvedVideoFile && fs.existsSync(resolvedVideoFile) ? createHash('sha256').update(fs.readFileSync(resolvedVideoFile)).digest('hex').slice(0, 16) : videoV;
    manifest[slug] = { poster: `/media/cards/${slug}.webp`, posterV: hash, ...(video ? { video } : {}), ...(resolvedVideoV ? { videoV: resolvedVideoV } : {}) };
    console.log(`${slug}: ${(encoded.length / 1024).toFixed(1)} KB`);
  }
  fs.writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Generated manifest for ${Object.keys(manifest).length} catalog posters.`);
} finally {
  socket?.close();
  try { if (process.platform === 'win32') execSync(`taskkill /PID ${chrome.pid} /T /F`, { stdio: 'ignore' }); else chrome.kill('SIGKILL'); } catch {}
  if (server) try { if (process.platform === 'win32') execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' }); else server.kill('SIGKILL'); } catch {}
  try { fs.rmSync(temp, { recursive: true, force: true }); } catch {}
}
