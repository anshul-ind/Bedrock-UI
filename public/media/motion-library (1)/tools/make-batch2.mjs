#!/usr/bin/env node
// Generates the batch-2 component folders (index.html each). node tools/make-batch2.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const RUNTIME = `/* ---------- runtime: identical in every component ---------- */
const D = 5.5;
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeBack = (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const bounce = (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
function start(render) {
  window.__duration = D;
  window.__render = (t) => render(((t % D) + D) % D);
  if (new URLSearchParams(location.search).has('capture')) return render(0);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return render(D * 0.45);
  const t0 = performance.now();
  (function loop(now) { render(((now - t0) / 1000) % D); requestAnimationFrame(loop); })(t0);
}`;

const CANVAS = `const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
function fit() { const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); }
addEventListener('resize', fit); fit();
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;`;

const canvasPage = (title, bg, aria, js) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:${bg}}canvas{position:fixed;inset:0;width:100%;height:100%;display:block}</style>
</head><body>
<canvas id="c" role="img" aria-label="${aria}"></canvas>
<script>
${RUNTIME}

/* ---------- component ---------- */
${CANVAS}
${js}
start(render);
</script></body></html>
`;

const domPage = (title, bg, css, body, js) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<style>
:root { --u: min(1vw, 1.3333vh); }   /* 1u = 1% of the width of a 4:3 stage */
html,body{margin:0;height:100%;overflow:hidden;background:${bg}}
.stage{position:fixed;inset:0;overflow:hidden;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
${css}
</style></head><body>
<div class="stage" id="stage">${body}</div>
<script>
${RUNTIME}

/* ---------- component ---------- */
${js}
start(render);
</script></body></html>
`;

const C = {};

/* 1 ---------------------------------------------------------------- sticky-note-drop */
C['sticky-note-drop'] = domPage('Sticky Note Drop', '#f3f6fb', `
.stage{background:linear-gradient(#f7f9fd,#eaf0f8)}
h1{position:absolute;left:0;right:0;top:46%;margin:0;text-align:center;font-size:calc(var(--u)*6.2);font-weight:800;letter-spacing:-.03em;color:#141821;line-height:1.05}
.sub{position:absolute;left:0;right:0;top:66%;text-align:center;font-size:calc(var(--u)*1.7);color:#6b7384}
.pill{position:absolute;left:50%;top:73%;transform:translateX(-50%);display:flex;align-items:center;gap:calc(var(--u)*1);background:#fff;border-radius:99px;padding:calc(var(--u)*.7) calc(var(--u)*.7) calc(var(--u)*.7) calc(var(--u)*2);box-shadow:0 calc(var(--u)*.8) calc(var(--u)*3) rgba(40,60,100,.14);font-size:calc(var(--u)*1.5);color:#9aa2b2}
.pill b{background:#1d2230;color:#fff;font-weight:600;border-radius:99px;padding:calc(var(--u)*.9) calc(var(--u)*2)}
.note{position:absolute;width:calc(var(--u)*20);height:calc(var(--u)*20);will-change:transform}
.note .shadow{position:absolute;inset:0;background:rgba(30,40,70,.28);filter:blur(calc(var(--u)*1.4));transform-origin:0 0}
.note .paper{position:absolute;inset:0;background:linear-gradient(160deg,var(--a),var(--b));box-shadow:inset 0 calc(var(--u)*-.6) calc(var(--u)*1.6) rgba(0,0,0,.06)}
.note .txt{position:absolute;inset:0;padding:calc(var(--u)*3.2) calc(var(--u)*2.2);box-sizing:border-box;font:italic 600 calc(var(--u)*2.15)/1.25 "Segoe Print","Bradley Hand","Comic Sans MS",cursive;color:#2a2a2a;transform:rotate(-5deg)}
.clip{position:absolute;width:calc(var(--u)*3);height:calc(var(--u)*8);left:calc(var(--u)*-3);top:calc(var(--u)*-1);will-change:transform}`,
`<h1 id="h">Notes that<br>actually stick.</h1><div class="sub" id="s">Small reminders, big follow-through.</div>
<div class="pill" id="p">Enter your email <b>Get access</b></div>
<div class="note" id="n1" style="--a:#ffe95c;--b:#ffd83a;left:38%;top:16%"><div class="shadow"></div><div class="paper"></div><div class="txt" id="t1">Looking great!<br>Ship it today.</div></div>
<div class="note" id="n2" style="--a:#ff9fcf;--b:#ff7fb9;left:77%;top:62%;width:calc(var(--u)*13);height:calc(var(--u)*13)"><div class="shadow"></div><div class="paper"></div><div class="txt" id="t2" style="font-size:calc(var(--u)*1.5);padding:calc(var(--u)*2.2) calc(var(--u)*1.5)">Call back<br>before 5.</div></div>
<svg class="clip" id="clip" viewBox="0 0 30 80"><path d="M8 62V16a8 8 0 0 1 16 0v52a12 12 0 0 1-24 0V22" fill="none" stroke="#8d96a8" stroke-width="3.4" stroke-linecap="round"/></svg>`,
`const $ = (id) => document.getElementById(id);
const [h, s, p, n1, n2, t1, t2, clip] = ['h','s','p','n1','n2','t1','t2','clip'].map($);
const U = () => innerWidth / 100 > innerHeight / 75 ? innerHeight / 75 : innerWidth / 100;
function drop(n, t, t0, rot0, rot1, dy) {
  const k = clamp((t - t0) / 0.8), y = (1 - bounce(k)) * -dy, r = lerp(rot0, rot1, easeOut(k));
  const sh = n.firstElementChild;
  n.style.transform = \`translateY(\${y}px) rotate(\${r}deg)\`;
  n.style.opacity = clamp(k * 6);
  sh.style.transform = \`translate(\${U() * (0.4 + 1.2 * k)}px,\${U() * (0.6 + 1.8 * k)}px) scale(.98)\`;
  sh.style.opacity = 0.25 + 0.75 * k;
}
function render(t) {
  const u = U(), out = smooth(4.55, 5.2, t), fadeIn = smooth(0, 0.5, t);
  h.style.opacity = fadeIn * (1 - out); h.style.transform = \`translateY(\${(1 - fadeIn) * 2 * u + out * -3 * u}px)\`;
  s.style.opacity = smooth(0.4, 1, t) * (1 - out); p.style.opacity = smooth(0.5, 1.1, t) * (1 - out);
  drop(n1, t, 0.35, 24, -7, 55 * u);
  drop(n2, t, 2.3, -26, 6, 40 * u);
  const fly = easeIO(out);
  n1.style.transform += \` translateY(\${-60 * u * fly}px)\`; n2.style.transform += \` translateY(\${-60 * u * fly}px)\`;
  n1.style.opacity = (parseFloat(n1.style.opacity)) * (1 - fly); n2.style.opacity = parseFloat(n2.style.opacity) * (1 - fly);
  t1.style.clipPath = \`inset(0 \${100 - 100 * clamp((t - 1.25) / 1.1)}% 0 0)\`;
  t2.style.clipPath = \`inset(0 \${100 - 100 * clamp((t - 3.0) / 0.8)}% 0 0)\`;
  const ck = easeBack(clamp((t - 1.7) / 0.5));
  const r1 = n1.getBoundingClientRect();
  clip.style.opacity = clamp((t - 1.7) / 0.2) * (1 - fly);
  clip.style.transform = \`translate(\${(n1.offsetLeft + u * 4.5 - clip.offsetLeft)}px,\${(n1.offsetTop - u * 4 - clip.offsetTop) + (1 - ck) * -8 * u - 60 * u * fly}px) rotate(-8deg)\`;
}`);

/* 2 ---------------------------------------------------------------- speed-streaks */
C['speed-streaks'] = canvasPage('Speed Streaks', '#e5132a', 'Radial ink streaks rushing past a small pod on red', `
const S = []; for (let i = 0; i < 300; i++) S.push({ a: rnd() * TAU, p: rnd(), n: 1 + Math.floor(rnd() * 3), w: 0.5 + rnd() * 2.2, l: 0.12 + rnd() * 0.4, k: rnd() });
const DUST = []; for (let i = 0; i < 120; i++) DUST.push({ a: rnd() * TAU, p: rnd(), n: 1 + Math.floor(rnd() * 2), r: 0.6 + rnd() * 2.2 });
function render(t) {
  const W = cv.width, H = cv.height, dpr = W / innerWidth, ph = t / D;
  ctx.fillStyle = '#e5132a'; ctx.fillRect(0, 0, W, H);
  const cx = W * 0.5, cy = H * 0.42, R = Math.hypot(W, H) * 0.62;
  ctx.fillStyle = '#f6ecc9'; ctx.beginPath(); ctx.arc(cx, cy, H * 0.17, 0, TAU); ctx.fill();   // pale sun
  ctx.lineCap = 'round';
  for (const s of S) {
    const p = (s.p + s.n * ph) % 1, p2 = Math.min(1, p + s.l * p);
    const r0 = R * Math.pow(p, 2.3), r1 = R * Math.pow(p2, 2.3);
    ctx.strokeStyle = s.k < 0.7 ? '#12171a' : s.k < 0.9 ? '#3f5358' : '#7a0b18';
    ctx.globalAlpha = smooth(0, 0.12, p);
    ctx.lineWidth = s.w * dpr * (0.3 + 2.4 * p);
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(s.a) * r0, cy + Math.sin(s.a) * r0); ctx.lineTo(cx + Math.cos(s.a) * r1, cy + Math.sin(s.a) * r1); ctx.stroke();
  }
  ctx.globalAlpha = 1; ctx.fillStyle = '#12171a';
  for (const d of DUST) { const p = (d.p + d.n * ph) % 1, r = R * Math.pow(p, 2.0); ctx.beginPath(); ctx.arc(cx + Math.cos(d.a) * r, cy + Math.sin(d.a) * r, d.r * dpr * (0.4 + 2 * p), 0, TAU); ctx.fill(); }
  // foreground pod: a small abstract capsule, banking and vibrating
  const sw = Math.sin(TAU * ph * 2), bank = -0.22 + 0.05 * Math.sin(TAU * ph);
  ctx.save(); ctx.translate(cx + sw * W * 0.004, H * 0.7 + Math.sin(TAU * ph * 4) * H * 0.003); ctx.rotate(bank);
  const w = W * 0.34, h = H * 0.11;
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(w * 0.04, h * 0.95, w * 0.5, h * 0.16, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#12171a'; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(-w / 2, -h, -w * 0.15, -h); ctx.lineTo(w * 0.28, -h * 0.9); ctx.quadraticCurveTo(w / 2, -h * 0.5, w / 2, 0); ctx.quadraticCurveTo(w / 2, h * 0.7, w * 0.3, h * 0.7); ctx.lineTo(-w * 0.4, h * 0.7); ctx.quadraticCurveTo(-w / 2, h * 0.7, -w / 2, 0); ctx.fill();
  ctx.fillStyle = '#f6ecc9'; ctx.fillRect(-w * 0.28, -h * 0.28, w * 0.62, h * 0.16);
  ctx.fillStyle = '#e5132a'; ctx.fillRect(-w * 0.28, -h * 0.02, w * 0.62, h * 0.1);
  ctx.fillStyle = '#1d262b'; ctx.beginPath(); ctx.ellipse(-w * 0.32, h * 0.62, h * 0.55, h * 0.55, 0, 0, TAU); ctx.ellipse(w * 0.3, h * 0.62, h * 0.55, h * 0.55, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#f6ecc9'; ctx.beginPath(); ctx.arc(-w * 0.32, h * 0.62, h * 0.2, 0, TAU); ctx.arc(w * 0.3, h * 0.62, h * 0.2, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#f6ecc9'; ctx.font = \`600 \${H * 0.022}px ui-sans-serif,system-ui,sans-serif\`; ctx.textBaseline = 'top';
  ctx.fillText('V E L O  /  0 7', W * 0.05, H * 0.05);
}`);

/* 3 ---------------------------------------------------------------- calm-horizon */
C['calm-horizon'] = canvasPage('Calm Horizon', '#1b2a38', 'Layered red dunes under a teal sky with a lone tree and its reflection', `
const CAN = []; for (let i = 0; i < 90; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()); CAN.push({ x: Math.cos(a) * r, y: Math.sin(a) * r * 0.8, s: 0.018 + rnd() * 0.03, c: rnd() }); }
function waves(W, H, ph) {
  const cols = ['#a82c2e', '#c93a38', '#e24b45', '#f4635b'];
  for (let k = 0; k < 4; k++) {
    const base = H * (0.34 + k * 0.055), dir = k % 2 ? -1 : 1, f = 1 + k * 0.5;
    ctx.fillStyle = cols[k]; ctx.beginPath(); ctx.moveTo(0, H * 0.62);
    for (let x = 0; x <= W; x += 8) { const u = x / W; ctx.lineTo(x, base + Math.sin(u * TAU * f + dir * TAU * ph + k) * H * 0.032 + Math.sin(u * TAU * (f * 2 + 1) - dir * TAU * ph * 2) * H * 0.008); }
    ctx.lineTo(W, H * 0.62); ctx.closePath(); ctx.fill();
  }
}
function tree(W, H, ph, flip) {
  const gx = W * 0.5, gy = H * 0.605, sc = H * 0.16, sway = Math.sin(TAU * ph) * 0.012 * W;
  ctx.save(); if (flip) { ctx.translate(0, H * 0.605 * 2); ctx.scale(1, -1); }
  ctx.strokeStyle = '#1d3a4a'; ctx.lineWidth = W * 0.0035; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.quadraticCurveTo(gx + sway * 0.3, gy - sc * 0.5, gx + sway * 0.8, gy - sc * 0.85); ctx.stroke();
  for (const c of CAN) { ctx.fillStyle = c.c < 0.5 ? '#2b5668' : '#3a7082'; ctx.beginPath(); ctx.arc(gx + sway + c.x * sc * 0.62 + Math.sin(TAU * ph + c.x * 3) * 2, gy - sc * 1.15 + c.y * sc * 0.52, sc * c.s * 1.5, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function render(t) {
  const W = cv.width, H = cv.height, ph = t / D;
  let g = ctx.createLinearGradient(0, 0, 0, H * 0.5); g.addColorStop(0, '#2a5865'); g.addColorStop(1, '#4b8794'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  waves(W, H, ph);
  g = ctx.createLinearGradient(0, H * 0.6, 0, H * 0.77); g.addColorStop(0, '#f2ecda'); g.addColorStop(1, '#d9d6c9'); ctx.fillStyle = g; ctx.fillRect(0, H * 0.6, W, H * 0.17);
  g = ctx.createLinearGradient(0, H * 0.77, 0, H); g.addColorStop(0, '#2a3e52'); g.addColorStop(1, '#0b1620'); ctx.fillStyle = g; ctx.fillRect(0, H * 0.77, W, H * 0.23);
  // shadow of tree on the ground
  ctx.fillStyle = 'rgba(30,60,75,.28)'; ctx.beginPath(); ctx.ellipse(W * 0.54, H * 0.625, W * 0.07, H * 0.007, 0, 0, TAU); ctx.fill();
  tree(W, H, ph, false);
  ctx.save(); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.rect(0, H * 0.77, W, H * 0.23); ctx.clip();
  ctx.translate(0, H * 0.17); tree(W, H, ph, true); ctx.restore();
  // little walker
  const wx = W * (0.27 + 0.012 * Math.sin(TAU * ph)), wy = H * 0.605;
  ctx.fillStyle = '#18202b'; ctx.fillRect(wx - W * 0.0016, wy - H * 0.028, W * 0.0032, H * 0.028); ctx.beginPath(); ctx.arc(wx, wy - H * 0.031, W * 0.0022, 0, TAU); ctx.fill();
  ctx.globalAlpha = 0.35; ctx.fillRect(wx - W * 0.0016, wy + H * 0.17, W * 0.0032, H * 0.028); ctx.globalAlpha = 1;
  // ripples on the water
  for (let i = 0; i < 14; i++) { const y = H * (0.79 + i * 0.015), a = 0.05 + 0.1 * (1 - i / 14), x0 = ((i * 0.37 + ph * (i % 2 ? 1 : -1)) % 1 + 1) % 1;
    ctx.strokeStyle = \`rgba(200,220,235,\${a})\`; ctx.lineWidth = Math.max(1, H * 0.0012); ctx.beginPath(); ctx.moveTo(W * (x0 - 0.15), y); ctx.lineTo(W * (x0 + 0.15), y); ctx.moveTo(W * (x0 - 1.15), y); ctx.lineTo(W * (x0 - 0.85), y); ctx.stroke(); }
}`);

/* 4 ---------------------------------------------------------------- mist-hills */
C['mist-hills'] = canvasPage('Mist Hills', '#7ec9ee', 'Rolling green hills with a large pale word between the layers and clouds drifting across a blue sky', `
const CL = [[0.05, 0.16, 0.13], [0.3, 0.27, 0.09], [0.55, 0.12, 0.11], [0.8, 0.22, 0.1], [0.95, 0.3, 0.08]];
function hill(W, H, base, amp, f, ph, c1, c2) {
  const g = ctx.createLinearGradient(0, base - amp, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) { const u = x / W; ctx.lineTo(x, base + Math.sin(u * TAU * f + ph) * amp + Math.sin(u * TAU * (f * 2.3) + ph * 2 + 1) * amp * 0.28); }
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
}
function render(t) {
  const W = cv.width, H = cv.height, ph = t / D;
  let g = ctx.createLinearGradient(0, 0, 0, H * 0.7); g.addColorStop(0, '#4bb6ee'); g.addColorStop(1, '#cdeefb'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (const [x0, y, r] of CL) {
    const x = ((x0 + ph * 1.0) % 1.4) * W * 1.0 - W * 0.2 + 0, cy = H * y, rr = W * r;
    ctx.save(); ctx.translate(x, cy); ctx.scale(1.5, 0.7); const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rr); rg.addColorStop(0, 'rgba(255,255,255,.95)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.fill(); ctx.restore();
  }
  hill(W, H, H * 0.62, H * 0.04, 1, TAU * ph, '#6dba45', '#4f9c34');
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = \`800 \${W * 0.2}px "Helvetica Neue",Helvetica,Arial,sans-serif\`; ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillText('meadow', W * 0.5, H * (0.8 + 0.012 * Math.sin(TAU * ph))); ctx.restore();
  hill(W, H, H * 0.74, H * 0.05, 1, -TAU * ph + 2, '#48a22a', '#2f7e1d');
  hill(W, H, H * 0.86, H * 0.045, 2, TAU * ph * 2 + 1, '#2f8a22', '#1d6a17');
  ctx.fillStyle = '#1b2b38'; ctx.textAlign = 'left'; ctx.font = \`500 \${H * 0.022}px ui-sans-serif,system-ui,sans-serif\`; ctx.textBaseline = 'top';
  ctx.fillText('Built for slow mornings.', W * 0.05, H * 0.06);
  ctx.textAlign = 'right'; ['Guide', 'Notes', 'Field'].forEach((s, i) => ctx.fillText(s, W * (0.95 - i * 0.07), H * 0.06));
}`);

/* 5 ---------------------------------------------------------------- floating-keys */
C['floating-keys'] = domPage('Floating Keys', '#eceef2', `
:root{--w:calc(var(--u)*17);--h:calc(var(--u)*6.5)}
.stage{background:radial-gradient(120% 90% at 50% 40%,#fafafa,#dfe2e8);perspective:calc(var(--u)*95)}
h1{position:absolute;left:0;right:0;top:19%;margin:0;text-align:center;font-size:calc(var(--u)*6.3);font-weight:800;letter-spacing:-.045em;line-height:.95;color:#0e0e10}
.eye{position:absolute;left:0;right:0;top:15%;text-align:center;font-size:calc(var(--u)*1.4);color:#8a8f9a}
.key{position:absolute;left:50%;top:60%;width:var(--w);height:var(--w);margin:calc(var(--w)/-2) 0 0 calc(var(--w)/-2);transform-style:preserve-3d;will-change:transform}
.face{position:absolute;backface-visibility:hidden}
.top{inset:0;transform:translateZ(calc(var(--h)/2));border-radius:calc(var(--u)*1.9);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:calc(var(--u)*6.5);background:var(--top);color:var(--ink);box-shadow:inset 0 calc(var(--u)*-.5) calc(var(--u)*1.2) rgba(0,0,0,.12),inset 0 calc(var(--u)*.4) calc(var(--u)*.8) rgba(255,255,255,.5)}
.side{background:var(--side)}
.l,.r{width:var(--h);height:var(--w);left:calc(50% - var(--h)/2);top:0}
.l{transform:rotateY(-90deg) translateZ(calc(var(--w)/2))}.r{transform:rotateY(90deg) translateZ(calc(var(--w)/2))}
.f,.b{width:var(--w);height:var(--h);top:calc(50% - var(--h)/2);left:0}
.f{transform:rotateX(-90deg) translateZ(calc(var(--w)/2))}.b{transform:rotateX(90deg) translateZ(calc(var(--w)/2))}
.shadow{position:absolute;left:50%;top:78%;width:calc(var(--u)*64);height:calc(var(--u)*7);margin-left:calc(var(--u)*-32);border-radius:50%;background:radial-gradient(closest-side,rgba(20,20,40,.22),transparent)}`,
`<div class="eye">We are good in creating</div><h1>Type something<br>worth keeping.</h1><div class="shadow"></div>`,
`const KEYS = [
  { ch: 'M', top: 'linear-gradient(#fff,#e6e6ea)', side: '#c9c9d0', ink: '#222', x: -31 },
  { ch: 'O', top: 'linear-gradient(#ff7a52,#f0381c)', side: '#c42a12', ink: '#fff', x: -10.5 },
  { ch: 'V', top: 'linear-gradient(#34343a,#0e0e12)', side: '#050507', ink: '#fff', x: 10.5 },
  { ch: '\\u2665', top: 'linear-gradient(#fff,#e6e6ea)', side: '#c9c9d0', ink: '#222', x: 31 },
];
const stage = document.getElementById('stage');
const els = KEYS.map((k) => {
  const e = document.createElement('div'); e.className = 'key'; e.style.setProperty('--top', k.top); e.style.setProperty('--side', k.side); e.style.setProperty('--ink', k.ink);
  e.innerHTML = '<div class="face top">' + k.ch + '</div><div class="face side l"></div><div class="face side r"></div><div class="face side f"></div><div class="face side b"></div>';
  stage.appendChild(e); return e;
});
function render(t) {
  const ph = t / D, u = Math.min(innerWidth / 100, innerHeight / 75);
  els.forEach((e, i) => {
    const k = KEYS[i], a = TAU * ph + i * 1.4;
    const press = Math.pow(Math.max(0, Math.sin(Math.PI * clamp((t - (1.0 + i * 0.7)) / 0.45))), 2);   // each key is pressed once per loop
    const enter = easeBack(clamp((t - i * 0.12) / 0.7)) * (1 - smooth(5.0, 5.4, t));
    const y = Math.sin(a) * 1.4 * u - 6 * u * (1 - enter), z = -press * 3.4 * u;
    e.style.opacity = clamp(enter * 3) * (1 - smooth(5.1, 5.5, t));
    e.style.transform = \`translate3d(\${k.x * u}px,\${y}px,\${z}px) rotateX(\${58 + 6 * Math.sin(a + 1)}deg) rotateZ(\${(i % 2 ? 1 : -1) * (13 + 5 * Math.cos(a))}deg) rotateY(\${6 * Math.sin(a * 1)}deg)\`;
  });
}`);

/* 6 ---------------------------------------------------------------- type-stack */
C['type-stack'] = domPage('Type Stack', '#fbfbf9', `
.stage{background:#fbfbf9}
.lines{position:absolute;left:14%;top:21%;right:8%}
.ln{overflow:hidden;line-height:.9;height:calc(var(--u)*13.5)}
.ln span{display:inline-block;font:900 calc(var(--u)*16)/1 "Arial Black","Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:-.055em;text-transform:uppercase;will-change:transform}
.ln.o span{color:#ee4b2b}
.star{position:absolute;left:11%;top:11%;width:calc(var(--u)*8);height:calc(var(--u)*8);will-change:transform}
.cap{position:absolute;left:14%;bottom:12%;display:flex;align-items:center;gap:calc(var(--u)*1.2);font-size:calc(var(--u)*1.5);color:#555;letter-spacing:.04em}
.bar{height:2px;background:#111;width:calc(var(--u)*12);transform-origin:0 0}`,
`<svg class="star" id="star" viewBox="-50 -50 100 100"><g fill="#ee4b2b"><rect x="-9" y="-46" width="18" height="92" rx="9"/><rect x="-9" y="-46" width="18" height="92" rx="9" transform="rotate(60)"/><rect x="-9" y="-46" width="18" height="92" rx="9" transform="rotate(120)"/></g></svg>
<div class="lines"><div class="ln"><span>Move</span></div><div class="ln"><span>with</span></div><div class="ln o"><span>intent</span></div></div>
<div class="cap"><div class="bar" id="bar"></div><span id="cap">a short note on staying in motion</span></div>`,
`const sp = [...document.querySelectorAll('.ln span')], star = document.getElementById('star'), bar = document.getElementById('bar'), cap = document.getElementById('cap');
function render(t) {
  const u = Math.min(innerWidth / 100, innerHeight / 75);
  sp.forEach((e, i) => {
    const dir = i % 2 ? 1 : -1;
    const inn = easeBack(clamp((t - (0.3 + i * 0.22)) / 0.8)), out = easeIO(clamp((t - (4.4 + i * 0.15)) / 0.5));
    e.style.transform = \`translateX(\${dir * 110 * (1 - inn) * -1 + dir * 110 * out}%)\`;
  });
  const inS = easeBack(clamp((t - 0.9) / 0.7)), outS = smooth(4.7, 5.3, t);
  star.style.transform = \`rotate(\${360 * easeIO(t / D) + 0}deg) scale(\${inS * (1 - outS)})\`;
  bar.style.transform = \`scaleX(\${easeOut(clamp((t - 1.5) / 0.7)) * (1 - easeIO(clamp((t - 4.6) / 0.5)))})\`;
  cap.style.opacity = smooth(1.8, 2.4, t) * (1 - smooth(4.6, 5.1, t));
}`);

/* 7 ---------------------------------------------------------------- wire-reach */
C['wire-reach'] = canvasPage('Wire Reach', '#16181b', 'Two wireframe fingers reaching toward each other until a spark of light passes between them', `
const STARS = []; for (let i = 0; i < 70; i++) STARS.push({ x: rnd(), y: rnd(), r: 0.5 + rnd() * 1.4, k: 1 + Math.floor(rnd() * 2), ph: rnd() * TAU });
function finger(tipX, side, ph, rotY) {
  // returns ring points: 18 rings x 14 segments, tapering finger bending slightly
  const rings = [];
  for (let i = 0; i < 18; i++) {
    const s = i / 17, x = lerp(side * 2.3, tipX, s), y = 0.22 - 0.2 * Math.sin(s * Math.PI * 0.9) * -1 * 0.4 - 0.3 * s * s * (side > 0 ? -1 : 1) * 0.0 + 0.08 * Math.sin(TAU * ph + s * 2) ;
    const r = 0.27 * (1 - 0.5 * s) * (1 + 0.1 * Math.sin(s * 14));
    const ring = [];
    for (let j = 0; j < 14; j++) { const a = (j / 14) * TAU; ring.push([x, y + Math.cos(a) * r, Math.sin(a) * r]); }
    rings.push(ring);
  }
  return rings;
}
function project(p, W, H, ry) { const c = Math.cos(ry), s = Math.sin(ry), x = p[0] * c + p[2] * s, z = -p[0] * s + p[2] * c + 2.9, f = H * 0.95 / z; return [W / 2 + x * f, H * 0.5 - p[1] * f, z]; }
function drawFinger(rings, color, W, H, ry, lw) {
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round';
  const P = rings.map((r) => r.map((p) => project(p, W, H, ry)));
  for (let i = 0; i < P.length; i++) { ctx.beginPath(); P[i].forEach((q, j) => (j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.globalAlpha = 0.35 + 0.65 * (i / P.length); ctx.stroke(); }
  for (let j = 0; j < 14; j++) { ctx.beginPath(); P.forEach((r, i) => (i ? ctx.lineTo(r[j][0], r[j][1]) : ctx.moveTo(r[j][0], r[j][1]))); ctx.globalAlpha = 0.55; ctx.stroke(); }
  ctx.globalAlpha = 1;
}
function render(t) {
  const W = cv.width, H = cv.height, dpr = W / innerWidth, ph = t / D;
  ctx.fillStyle = '#16181b'; ctx.fillRect(0, 0, W, H);
  for (const s of STARS) { ctx.fillStyle = \`rgba(255,255,255,\${0.15 + 0.3 * (0.5 + 0.5 * Math.sin(TAU * ph * s.k + s.ph))})\`; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r * dpr, 0, TAU); ctx.fill(); }
  const c = easeIO(0.5 - 0.5 * Math.cos(TAU * ph)), ry = 0.35 * Math.sin(TAU * ph) + 0.1;
  const gap = lerp(0.95, 0.06, c);
  drawFinger(finger(-gap, -1, ph, ry), '#ee7a55', W, H, ry, 1.1 * dpr);
  drawFinger(finger(gap, 1, ph + 0.5, ry), '#f1d6c4', W, H, ry, 1.1 * dpr);
  const k = smooth(0.82, 1, c);
  if (k > 0) {
    const mx = W / 2, my = H * 0.5 - 0.2 * (H * 0.95 / 2.9);
    const g = ctx.createRadialGradient(mx, my, 0, mx, my, H * 0.28 * k); g.addColorStop(0, \`rgba(255,235,210,\${0.95 * k})\`); g.addColorStop(0.3, \`rgba(255,140,90,\${0.45 * k})\`); g.addColorStop(1, 'rgba(255,120,70,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = \`rgba(255,235,210,\${0.7 * k})\`; ctx.lineWidth = 1.2 * dpr;
    for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU + 0.3, r0 = H * 0.02, r1 = H * (0.04 + 0.1 * ((i * 7) % 5) / 5) * k; ctx.beginPath(); ctx.moveTo(mx + Math.cos(a) * r0, my + Math.sin(a) * r0); ctx.lineTo(mx + Math.cos(a) * (r0 + r1), my + Math.sin(a) * (r0 + r1)); ctx.stroke(); }
  }
}`);

/* 8 ---------------------------------------------------------------- tilted-gallery */
C['tilted-gallery'] = domPage('Tilted Gallery', '#101012', `
.stage{background:radial-gradient(100% 80% at 50% 50%,#1b1b20,#0b0b0d)}
.tilt{position:absolute;left:50%;top:50%;width:0;height:0;transform:rotate(-12deg)}
.row{position:absolute;left:calc(var(--u)*-80);display:flex;gap:calc(var(--u)*2);will-change:transform}
.card{flex:none;width:calc(var(--u)*17);height:calc(var(--u)*22);border-radius:calc(var(--u)*1.2);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.5)}
.over{position:absolute;inset:0;background:radial-gradient(40% 30% at 50% 50%,rgba(8,8,10,.86),transparent);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*2);color:#f5f1e8}
.over h1{margin:0;font-weight:500;font-size:calc(var(--u)*5);letter-spacing:-.03em;line-height:1}
.over h1 i{font-family:Georgia,"Times New Roman",serif;font-weight:400}
.over b{font-weight:500;font-size:calc(var(--u)*1.5);padding:calc(var(--u)*1) calc(var(--u)*2.6);border:1px solid rgba(255,255,255,.35);border-radius:99px;background:rgba(255,255,255,.08);backdrop-filter:blur(8px)}`,
`<div class="tilt" id="tilt"></div><div class="over"><h1>Every frame<br><i>keeps moving</i></h1><b>View gallery</b></div>`,
`const ARTS = [
  'linear-gradient(160deg,#ff9a6b,#b3341f)', 'linear-gradient(200deg,#2d3b58,#0f1626)', 'conic-gradient(from 40deg at 50% 60%,#e9d5a1,#9a6b3c,#e9d5a1)', 'linear-gradient(180deg,#d9d4c8 0 55%,#2a2a2e 55%)',
  'radial-gradient(circle at 35% 35%,#ffe8a8,#d8742e 60%,#4b1d12)', 'repeating-linear-gradient(115deg,#2a3a3d 0 10px,#3b5256 10px 20px)', 'linear-gradient(135deg,#c9d6df,#52616b)', 'radial-gradient(120% 80% at 50% 100%,#f3c9a5,#7a4a5b 60%,#231a2c)',
];
const PITCH = 19, N = 4, tilt = document.getElementById('tilt');
const rows = [-27, 0, 27].map((y, r) => {
  const row = document.createElement('div'); row.className = 'row'; row.style.top = 'calc(var(--u) * ' + (y - 11) + ')';
  for (let i = 0; i < N * 6; i++) { const c = document.createElement('div'); c.className = 'card'; c.style.background = ARTS[(i + r * 3) % N + (r % 2) * N]; row.appendChild(c); }
  tilt.appendChild(row); return row;
});
function render(t) {
  const u = Math.min(innerWidth / 100, innerHeight / 75), ph = t / D;
  rows.forEach((row, r) => { const dir = r === 1 ? 1 : -1; row.style.transform = \`translateX(\${dir * -ph * N * PITCH * u - (dir > 0 ? 0 : N * PITCH * u)}px)\`; });
}`);

/* 9 ---------------------------------------------------------------- section-wipe */
C['section-wipe'] = domPage('Section Wipe', '#0f1115', `
.sc{position:absolute;inset:0;will-change:clip-path}
.big{position:absolute;left:5%;bottom:14%;font:900 calc(var(--u)*19)/.9 "Arial Black","Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:-.05em;overflow:hidden}
.big span{display:inline-block;will-change:transform}
.num{position:absolute;right:6%;top:9%;text-align:right;font-weight:700;font-size:calc(var(--u)*10);letter-spacing:-.04em;line-height:1}
.lab{position:absolute;right:6%;top:calc(9% + var(--u)*10.5);font-size:calc(var(--u)*1.5);opacity:.7}
.tag{position:absolute;left:5%;top:9%;font-size:calc(var(--u)*1.5);letter-spacing:.08em}
.mq{position:absolute;left:0;right:0;bottom:0;height:calc(var(--u)*5);overflow:hidden;border-top:1px solid rgba(128,128,128,.4);display:flex;align-items:center;white-space:nowrap}
.mq div{display:flex;will-change:transform}.mq span{width:calc(var(--u)*24);flex:none;font-size:calc(var(--u)*1.4);letter-spacing:.1em}
.dots{position:absolute;left:5%;bottom:calc(var(--u)*7);display:flex;gap:calc(var(--u)*.8)}.dots i{width:calc(var(--u)*.8);height:calc(var(--u)*.8);border-radius:50%;background:currentColor;opacity:.3}`,
`<div id="root"></div>`,
`const SC = [
  { bg: '#ee4b2b', fg: '#0f1115', w: 'Plan', n: 299, l: 'projects shipped', tag: '01 / DISCOVER' },
  { bg: '#0f1115', fg: '#f4f0e6', w: 'Build', n: 14, l: 'countries served', tag: '02 / CRAFT' },
  { bg: '#e9e1cd', fg: '#15151a', w: 'Test', n: 98, l: 'percent satisfied', tag: '03 / REFINE' },
  { bg: '#2540ff', fg: '#f7f7ff', w: 'Ship', n: 15, l: 'people on the team', tag: '04 / LAUNCH' },
];
const root = document.getElementById('root'), S = D / SC.length;
const els = SC.map((s, i) => {
  const e = document.createElement('div'); e.className = 'sc'; e.style.background = s.bg; e.style.color = s.fg; e.style.zIndex = i;
  e.innerHTML = '<div class="tag">' + s.tag + '</div><div class="num"></div><div class="lab">' + s.l + '</div><div class="big"><span>' + s.w + '.</span></div><div class="dots">' + SC.map((_, k) => '<i style="opacity:' + (k === i ? 1 : 0.3) + '"></i>').join('') + '</div>' +
    '<div class="mq"><div>' + Array(6).fill(SC.map((x) => '<span>' + x.w.toUpperCase() + ' \\u2022 ' + x.tag.slice(5) + '</span>').join('')).join('') + '</div></div>';
  root.appendChild(e); return { e, num: e.querySelector('.num'), word: e.querySelector('.big span'), mq: e.querySelector('.mq div'), n: s.n };
});
function render(t) {
  const u = Math.min(innerWidth / 100, innerHeight / 75), WIPE = 0.6;
  const cur = Math.floor(t / S), lt = t - cur * S;
  els.forEach((o, i) => {
    // Layering: the current scene is on top; the one before it stays visible underneath.
    const prev = (cur + SC.length - 1) % SC.length;
    const visible = i === cur || i === prev;
    o.e.style.display = visible ? 'block' : 'none';
    o.e.style.zIndex = i === cur ? 2 : 1;
    if (i === cur) {
      const k = easeIO(clamp(lt / WIPE));
      o.e.style.clipPath = i % 2 === 0 ? \`inset(0 0 0 \${100 - 100 * k}%)\` : \`inset(\${100 - 100 * k}% 0 0 0)\`;
      const w = easeOut(clamp((lt - 0.25) / 0.7)); o.word.style.transform = \`translateY(\${(1 - w) * 105}%)\`;
      o.num.textContent = '+' + Math.round(o.n * easeOut(clamp((lt - 0.2) / 1.0)));
    } else { o.e.style.clipPath = 'inset(0)'; o.word.style.transform = 'translateY(0)'; o.num.textContent = '+' + o.n; }
    o.mq.style.transform = \`translateX(\${-(t / D) * 4 * 24 * u * 2 % (4 * 24 * u)}px)\`;
  });
}`);

/* 10 --------------------------------------------------------------- night-meadow */
C['night-meadow'] = canvasPage('Night Meadow', '#0b1230', 'A night sky with twinkling stars, a rising trail of light, warm clouds and a flowered hillside', `
const ST = []; for (let i = 0; i < 160; i++) ST.push({ x: rnd(), y: rnd() * 0.6, r: 0.5 + rnd() * 1.5, k: 1 + Math.floor(rnd() * 2), ph: rnd() * TAU });
const FL = []; for (let i = 0; i < 320; i++) FL.push({ x: rnd(), d: rnd(), r: 0.8 + rnd() * 1.8, ph: rnd() * TAU, c: rnd() < 0.8 ? '#f08a2f' : rnd() < 0.5 ? '#f3d27a' : '#e9e6dc' });
const hy = (u, W, H) => H * 0.66 + Math.sin(u * TAU * 0.8 + 1.2) * H * 0.035 + Math.sin(u * TAU * 2.1) * H * 0.01;
function render(t) {
  const W = cv.width, H = cv.height, dpr = W / innerWidth, ph = t / D;
  let g = ctx.createLinearGradient(0, 0, 0, H * 0.7); g.addColorStop(0, '#0a1230'); g.addColorStop(0.6, '#1f4568'); g.addColorStop(1, '#5d7f93'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (const s of ST) { ctx.fillStyle = \`rgba(255,244,225,\${0.2 + 0.7 * (0.5 + 0.5 * Math.sin(TAU * ph * s.k + s.ph))})\`; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r * dpr, 0, TAU); ctx.fill(); }
  // warm clouds
  for (const [x, y, r] of [[0.14, 0.55, 0.16], [0.86, 0.5, 0.14], [0.55, 0.6, 0.12], [0.35, 0.62, 0.09]]) {
    const cx = (x + 0.012 * Math.sin(TAU * ph + x * 9)) * W, cy = y * H, rr = r * W;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1.4, 0.55); const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rr); rg.addColorStop(0, 'rgba(255,224,190,.85)'); rg.addColorStop(0.5, 'rgba(240,180,150,.35)'); rg.addColorStop(1, 'rgba(240,180,150,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.fill(); ctx.restore();
  }
  // rising dotted trail
  for (let i = 0; i < 22; i++) { const f = (i / 22 + ph) % 1, y = H * (0.5 - f * 0.46), a = Math.sin(Math.PI * f); ctx.fillStyle = \`rgba(255,200,160,\${0.8 * a})\`; ctx.beginPath(); ctx.arc(W * 0.52, y, (1 + 1.6 * (1 - f)) * dpr, 0, TAU); ctx.fill(); }
  // hill
  g = ctx.createLinearGradient(0, H * 0.6, 0, H); g.addColorStop(0, '#31471e'); g.addColorStop(0.4, '#16240f'); g.addColorStop(1, '#070d09'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) ctx.lineTo(x, hy(x / W, W, H)); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  for (const f of FL) { const x = f.x * W, y = hy(f.x, W, H) + f.d * (H - hy(f.x, W, H)) * 0.9 + 4; ctx.fillStyle = f.c; ctx.globalAlpha = 0.45 + 0.4 * f.d; ctx.beginPath(); ctx.arc(x + Math.sin(TAU * ph + f.ph) * 1.6 * dpr, y, f.r * dpr * (0.6 + f.d), 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
  // tiny seated figure
  const fx = W * 0.44, fy = hy(0.44, W, H); ctx.fillStyle = '#080b0d'; ctx.beginPath(); ctx.arc(fx, fy - H * 0.027, W * 0.0042, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx - W * 0.006, fy + 1); ctx.quadraticCurveTo(fx - W * 0.006, fy - H * 0.02, fx, fy - H * 0.022); ctx.quadraticCurveTo(fx + W * 0.008, fy - H * 0.03, fx + W * 0.012, fy - H * 0.04); ctx.lineTo(fx + W * 0.009, fy - H * 0.038); ctx.quadraticCurveTo(fx + W * 0.007, fy - H * 0.018, fx + W * 0.006, fy + 1); ctx.fill();
  ctx.fillStyle = '#f2ead8'; ctx.font = \`400 \${H * 0.03}px Georgia,"Times New Roman",serif\`; ctx.textBaseline = 'top'; ctx.fillText('Work fast. Live slow.', W * 0.05, H * 0.05);
}`);

for (const [slug, html] of Object.entries(C)) { mkdirSync(path.join(root, 'components', slug), { recursive: true }); writeFileSync(path.join(root, 'components', slug, 'index.html'), html); }
console.log('wrote', Object.keys(C).length, 'components');
