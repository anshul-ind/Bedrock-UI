#!/usr/bin/env node
// Render one component to an MP4 + poster + contact sheet. Node only (no Python).
//
//   node render.mjs ../components/dither-drift
//   node render.mjs ../components/dither-drift --w 1440 --h 1080 --fps 30
//
// How it works: every component page exposes window.__render(t) (draws the exact frame at time t seconds)
// and window.__duration (loop length). With ?capture in the URL the page does not animate on its own.
// This script steps t frame by frame, screenshots each frame in headless Chrome and pipes the JPEGs to ffmpeg.
//
// Needs: Chrome/Chromium (CHROME_PATH or /usr/bin/google-chrome) and ffmpeg on PATH.

import puppeteer from 'puppeteer-core';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith('--'));
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
if (!dir) {
  console.error('Usage: node render.mjs <component-dir> [--w 1440] [--h 1080] [--fps 30]');
  process.exit(1);
}

const W = opt('w', 1440);
const H = opt('h', 1080);
const FPS = opt('fps', 30);
const htmlPath = path.resolve(dir, 'index.html');
if (!existsSync(htmlPath)) {
  console.error(`No index.html in ${dir}`);
  process.exit(1);
}
const outMp4 = path.resolve(dir, 'video.mp4');
const outPoster = path.resolve(dir, 'poster.jpg');
const outSheet = path.resolve(dir, 'sheet.jpg');

const chrome = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--force-device-scale-factor=1', '--hide-scrollbars', '--font-render-hinting=none'],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`${pathToFileURL(htmlPath).href}?capture`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready);

  const duration = await page.evaluate(() => window.__duration);
  if (!duration) throw new Error('Page does not define window.__duration / window.__render');
  const frames = Math.round(duration * FPS);

  const ff = spawn(
    'ffmpeg',
    [
      '-v', 'error', '-y',
      '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart', outMp4,
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  );
  const done = new Promise((res, rej) => {
    ff.on('close', (code) => (code === 0 ? res() : rej(new Error(`ffmpeg exited ${code}`))));
    ff.on('error', rej);
  });

  let posterBuf = null;
  for (let i = 0; i < frames; i++) {
    const t = i / FPS;
    await page.evaluate((tt) => window.__render(tt), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (i === Math.round(frames * 0.42)) posterBuf = buf;
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await done;

  if (posterBuf) (await import('node:fs')).writeFileSync(outPoster, posterBuf);

  // Contact sheet: 6 evenly spaced frames across the loop (for quick checking).
  spawnSync('ffmpeg', [
    '-v', 'error', '-y', '-i', outMp4,
    '-vf', `select='not(mod(n\\,${Math.round(frames / 6)}))',scale=480:-1,tile=3x2`,
    '-frames:v', '1', outSheet,
  ]);

  console.log(`${path.basename(path.resolve(dir))}: ${frames} frames @${FPS}fps, ${duration}s -> video.mp4, poster.jpg, sheet.jpg`);
  if (errors.length) console.log('PAGE ERRORS:\n' + errors.join('\n'));
} finally {
  await browser.close();
}
