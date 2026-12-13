import { useEffect, useRef } from 'react';

type Props = { text?: string; className?: string };
type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

const GAP = 6;        // distance between dots (px)
const RADIUS = 110;   // cursor reach (px)
const PUSH = 2.2;     // how hard dots are pushed away
const SWIRL = 1.6;    // how much they curl around the cursor
const SPRING = 0.035; // how fast they return
const DAMPING = 0.86;
const IDLE_MS = 1500;  // the word starts moving by itself after this long

export default function BedrockDotText({ text = 'Bedrock', className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = { x: -9999, y: -9999 };
    let dots: Dot[] = [];
    let stars: { x: number; y: number; p: number }[] = [];
    let w = 0, h = 0, size = 3, frame = 0, visible = true, alive = true;
    let lastMove = -IDLE_MS;

    const build = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Draw the word off screen, then keep one dot for every filled cell.
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      const family = getComputedStyle(canvas).fontFamily;
      o.font = `600 100px ${family}`;
      const fontSize = Math.min((100 * w * 0.96) / o.measureText(text).width, h * 0.9);
      o.font = `600 ${fontSize}px ${family}`;
      o.textAlign = 'center';
      const m = o.measureText(text);
      o.fillText(text, w / 2, (h + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);

      const gap = w < 640 ? GAP - 2 : GAP;
      size = gap / 2;
      const data = o.getImageData(0, 0, w, h).data;
      dots = [];
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          if (data[(y * w + x) * 4 + 3] > 128) dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
        }
      }
      stars = Array.from({ length: Math.round(w / 14) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        p: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = '#5b8def';
      for (const s of stars) {
        ctx.globalAlpha = calm.matches ? 0.35 : 0.15 + 0.45 * Math.abs(Math.sin(time / 900 + s.p));
        ctx.fillRect(s.x, s.y, 2, 2);
      }
      ctx.globalAlpha = 1;

      // With no cursor on the word, an invisible one sweeps across it in a loop.
      let px = mouse.x, py = mouse.y;
      if (!calm.matches && time - lastMove > IDLE_MS) {
        px = w * (0.5 + 0.42 * Math.sin(time / 1900));
        py = h * (0.5 + 0.22 * Math.sin(time / 700));
      }

      for (const d of dots) {
        const dx = d.x - px;
        const dy = d.y - py;
        const dist = Math.hypot(dx, dy);
        if (dist < RADIUS && dist > 0.1) {
          const force = (1 - dist / RADIUS) ** 2;
          d.vx += ((dx / dist) * PUSH - (dy / dist) * SWIRL) * force;
          d.vy += ((dy / dist) * PUSH + (dx / dist) * SWIRL) * force;
        }
        d.vx = (d.vx + (d.hx - d.x) * SPRING) * DAMPING;
        d.vy = (d.vy + (d.hy - d.y) * SPRING) * DAMPING;
        d.x += d.vx;
        d.y += d.vy;
        const moved = Math.min(1, Math.hypot(d.x - d.hx, d.y - d.hy) / 14);
        // grey at rest, blue while disturbed
        ctx.fillStyle = `rgb(${90 - 4 * moved}, ${94 + 46 * moved}, ${102 + 140 * moved})`;
        ctx.fillRect(d.x, d.y, size, size);
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (mouse.x >= 0 && mouse.x <= r.width && mouse.y >= 0 && mouse.y <= r.height) lastMove = performance.now();
    };
    const leave = () => { mouse.x = mouse.y = -9999; };

    const resize = new ResizeObserver(build);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });

    document.fonts.ready.then(() => {
      if (!alive) return;
      resize.observe(canvas);
      view.observe(canvas);
    });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', leave);
    document.addEventListener('pointerleave', leave);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', leave);
      document.removeEventListener('pointerleave', leave);
    };
  }, [text]);

  return (
    <canvas
      ref={ref}
      className={className}
      role="img"
      aria-label={text}
      style={{ display: 'block', width: '100%', height: 'clamp(120px, 22vw, 320px)' }}
    />
  );
}