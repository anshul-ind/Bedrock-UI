import { useEffect, useLayoutEffect, useRef, useState } from 'react';

type Card = { href: string; image: string; title: string };

const WORDS = ['vibecoding', 'agent-first', 'design-led', 'prompt-driven'];
const BROWS = ['NEW · 120+ components', 'NEW · Prompts for every piece', 'NEW · Light and dark'];

function useFlag(query: string) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const apply = () => setOn(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [query]);
  return on;
}

function Rotator({ items }: { items: string[] }) {
  const reduced = useFlag('(prefers-reduced-motion: reduce)');
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'in' | 'show' | 'out'>('show');
  const [paused, setPaused] = useState(false);
  const measure = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number>();

  useLayoutEffect(() => {
    setWidth(measure.current?.offsetWidth);
  }, [index, items]);

  useEffect(() => {
    const node = measure.current?.parentElement;
    if (!node) return;
    const sync = (visible: boolean) => setPaused(!visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => sync(entry.isIntersecting));
    observer.observe(node);
    const onVis = () => sync(node.getBoundingClientRect().bottom > 0 && node.getBoundingClientRect().top < window.innerHeight);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  useEffect(() => {
    if (!reduced) return;
    setIndex(0);
    setPhase('show');
  }, [reduced]);

  useEffect(() => {
    if (reduced || paused || phase !== 'show') return;
    const id = window.setTimeout(() => setPhase('out'), 2600);
    return () => window.clearTimeout(id);
  }, [reduced, paused, phase, index]);

  useEffect(() => {
    if (reduced || phase !== 'out') return;
    const id = window.setTimeout(() => {
      setIndex((value) => (value + 1) % items.length);
      setPhase('in');
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('show')));
    }, 450);
    return () => window.clearTimeout(id);
  }, [phase, items.length]);

  return (
    <span className="word-slot" style={{ width }} aria-hidden="true">
      <span className="word-measure" ref={measure}>{items[index]}</span>
      <span className={`word-motion${phase === 'out' ? ' is-out' : ''}${phase === 'in' ? ' is-in' : ''}`}>{items[index]}</span>
    </span>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

const ASPECTS = [0.72, 0.66, 0.8, 0.63, 0.75, 0.7, 0.84, 0.68, 0.62, 0.78];

type Placed = {
  x: number;
  y: number;
  z: number;
  rot: number;
  s: number;
  t: number;
  stretch: number;
  blur: number;
  opacity: number;
  streak: number;
};

function heroScale(narrow: boolean) {
  if (narrow) return 0.6;
  return clamp(window.innerWidth / 1920, 0.62, 1);
}

function layoutCards(offset: number, half: number, widths: number[], scale: number, narrow: boolean): (Placed | null)[] {
  const count = widths.length;
  const gap = clamp(10 * scale, 6, 12);
  const pitches = widths.map((width) => width * 0.94 + gap);
  const total = pitches.reduce((sum, pitch) => sum + pitch, 0) || 1;
  let local = ((offset % total) + total) % total;
  let cursor = 0;
  let center = 0;
  let fraction = 0;
  for (let index = 0; index < count; index += 1) {
    if (cursor + pitches[index] > local || index === count - 1) {
      center = index;
      fraction = clamp((local - cursor) / pitches[index], 0, 0.999);
      break;
    }
    cursor += pitches[index];
  }

  const metrics = (x: number, width: number) => {
    const t = clamp(x / half, -1.2, 1.2);
    const abs = Math.abs(t);
    const sized = 0.8 + (1.14 - 0.8) * smoothstep(0, 1, abs);
    let degrees = 14 * abs + 54 * smoothstep(0.55, 1.1, abs) ** 1.2;
    if (narrow) degrees = Math.min(degrees, 40);
    const rot = -Math.sign(t) * degrees;
    const z = -(1 - Math.min(abs, 1)) * 90;
    const persp = 1100 / (1100 - z);
    const rad = (degrees * Math.PI) / 180;
    const wScaled = width * sized;
    const stretch = abs > 0.78 ? 1.06 : 1;
    const projected = wScaled * Math.max(Math.cos(rad), 0.55);
    return { t, abs, sized, rot, z, persp, stretch, projected };
  };

  const stepTo = (fromX: number, direction: number, fromWidth: number, toWidth: number) => {
    let next = fromX + direction * (fromWidth * 0.9 + gap + toWidth * 0.9);
    for (let pass = 0; pass < 14; pass += 1) {
      const mFrom = metrics(fromX, fromWidth);
      const mTo = metrics(next, toWidth);
      const avgPersp = (mFrom.persp + mTo.persp) / 2;
      const placed = fromX + direction * (mFrom.projected / 2 + gap / avgPersp + mTo.projected / 2);
      if (Math.abs(placed - next) < 0.02) return placed;
      next = placed;
    }
    return next;
  };

  let centerX = 0;
  const nextWidth = widths[(center + 1) % count];
  for (let pass = 0; pass < 6; pass += 1) {
    const ahead = stepTo(centerX, 1, widths[center], nextWidth);
    centerX = -fraction * (ahead - centerX);
  }

  const placed: (Placed | null)[] = Array(count * 2).fill(null);
  const paint = (logical: number, x: number, copy: number) => {
    const { t, abs, sized, rot, z, stretch } = metrics(x, widths[logical]);
    const fade = smoothstep(0.78, 1.15, abs);
    placed[logical + copy * count] = {
      x,
      y: -(abs ** 2) * 26 * scale,
      z,
      rot,
      s: sized,
      t,
      stretch,
      blur: 0,
      opacity: 1 - fade * 0.85,
      streak: abs > 0.78 ? Math.min(0.35, fade * 0.35) : 0,
    };
  };

  paint(center, centerX, 0);
  let x = centerX;
  let previous = center;
  for (let step = 1; step < count; step += 1) {
    const index = (center + step) % count;
    x = stepTo(x, 1, widths[previous], widths[index]);
    if (Math.abs(x) > half + 420) break;
    paint(index, x, placed[index] ? 1 : 0);
    previous = index;
  }
  x = centerX;
  previous = center;
  for (let step = 1; step < count; step += 1) {
    const index = (center - step + count) % count;
    x = stepTo(x, -1, widths[previous], widths[index]);
    if (Math.abs(x) > half + 420) break;
    paint(index, x, placed[index] ? 1 : 0);
    previous = index;
  }

  const frosted = placed
    .filter((card): card is Placed => Boolean(card && Math.abs(card.t) > 0.78))
    .sort((a, b) => Math.abs(b.t) - Math.abs(a.t))
    .slice(0, 4);
  frosted.forEach((card) => {
    const amount = smoothstep(0.78, 1.15, Math.abs(card.t));
    card.blur = (narrow ? 4 : 10) * amount;
  });
  return placed;
}

export default function HeroStage({ cards, price }: { cards: Card[]; price: number }) {
  const reduced = useFlag('(prefers-reduced-motion: reduce)');
  const narrow = useFlag('(max-width: 767px)');
  const stageRef = useRef<HTMLDivElement>(null);
  const tunnelRef = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLAnchorElement | null)[]>([]);
  const shown = narrow ? cards.slice(0, 9) : cards;
  const loop = [...shown, ...shown];
  const eager = new Set([0, 1, 2, shown.length - 1, shown.length - 2, shown.length - 3].filter((index) => index >= 0));

  useEffect(() => {
    const stage = stageRef.current;
    const tunnel = tunnelRef.current;
    if (!stage || !tunnel) return;
    const source = narrow ? cards.slice(0, 9) : cards;
    const widths = () => {
      const scale = heroScale(narrow);
      const height = 210 * scale;
      return source.map((_, index) => height * ASPECTS[index % ASPECTS.length]);
    };
    const apply = (offset: number) => {
      const scale = heroScale(narrow);
      const half = Math.max(1, (stage.clientWidth || window.innerWidth) / 2);
      const placed = layoutCards(offset, half, widths(), scale, narrow);
      const height = 210 * scale;
      placed.forEach((card, index) => {
        const node = nodes.current[index];
        if (!node) return;
        const width = widths()[index % shown.length];
        node.style.width = `${width}px`;
        node.style.height = `${height}px`;
        if (!card) {
          node.style.opacity = '0';
          node.style.visibility = 'hidden';
          return;
        }
        node.style.visibility = 'visible';
        node.style.zIndex = String(120 - Math.round(Math.abs(card.t) * 80));
        node.style.opacity = String(card.opacity);
        node.style.filter = card.blur > 0.2
          ? `blur(${card.blur.toFixed(2)}px) saturate(1.25) brightness(1.04)`
          : 'none';
        node.style.transform = `translate3d(calc(-50% + ${card.x.toFixed(2)}px), calc(-50% + ${card.y.toFixed(2)}px), ${card.z.toFixed(2)}px) rotateY(${card.rot.toFixed(2)}deg) scale(${card.s.toFixed(3)})`;
        const streak = node.querySelector<HTMLElement>('[data-streak]');
        if (streak) {
          streak.style.opacity = String(card.streak);
          streak.style.transform = card.streak > 0 ? `scaleX(${card.stretch})` : 'none';
          streak.style.background = card.t >= 0
            ? 'linear-gradient(90deg, rgba(90, 150, 255, 0.9), rgba(255, 150, 70, 0.95))'
            : 'linear-gradient(90deg, rgba(255, 150, 70, 0.95), rgba(90, 150, 255, 0.9))';
        }
      });
    };

    if (reduced) {
      apply(0);
      const onResize = () => apply(0);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }
    let offset = 0;
    const onResize = () => apply(offset);
    let inertia = 0;
    let dragging = false;
    let lastX = 0;
    let moved = 0;
    let hover = 1;
    let hoverTarget = 1;
    let boost = 1;
    let boostTarget = 1;
    let last = performance.now();
    let frame = 0;
    let running = false;
    let visible = true;
    let lastScroll = window.scrollY;

    const onScroll = () => {
      const next = window.scrollY;
      boostTarget = clamp(1 + (next - lastScroll) * 0.12, -2, 2);
      lastScroll = next;
    };
    const onEnter = () => { hoverTarget = 0.2; };
    const onLeave = () => { hoverTarget = 1; dragging = false; };
    const onDown = (event: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = event.clientX;
      inertia = 0;
      try { stage.setPointerCapture(event.pointerId); } catch { /* synthetic events have no pointer */ }
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      moved += Math.abs(dx);
      offset -= dx;
      inertia = -dx / 0.016;
    };
    const onUp = () => { dragging = false; };
    const onClick = (event: MouseEvent) => {
      if (moved > 6) event.preventDefault();
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      hover += (hoverTarget - hover) * 0.08;
      boost += (boostTarget - boost) * 0.12;
      boostTarget += (1 - boostTarget) * 0.08;
      if (!dragging) {
        offset += (26 * hover * boost + inertia) * dt;
        inertia *= 0.94;
      }
      apply(offset);
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    observer.observe(tunnel);
    const onVis = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    stage.addEventListener('pointerenter', onEnter);
    stage.addEventListener('pointerleave', onLeave);
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('click', onClick);
    start();
    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      stage.removeEventListener('pointerenter', onEnter);
      stage.removeEventListener('pointerleave', onLeave);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('click', onClick);
    };
  }, [reduced, narrow, cards]);

  return (
    <section className={`hero${reduced ? ' is-still' : ''}`} aria-label="Introduction">
      <div className="hero-copy">
        <p className="eyebrow">
          <Rotator items={BROWS} />
        </p>
        <h1 aria-label="The premium UI library for the vibecoding, agent-first, design-led, and prompt-driven era.">
          <span aria-hidden="true">The premium UI library<br />for the <Rotator items={WORDS} /> era.</span>
        </h1>
      </div>
      <div className="tunnel" ref={tunnelRef}>
        <div className="tunnel-stage" ref={stageRef}>
          <div className="tunnel-track">
            {loop.map((card, index) => (
              <a
                key={`${card.href}-${index}`}
                href={card.href}
                className="tunnel-card"
                aria-label={index < shown.length ? card.title : undefined}
                aria-hidden={index >= shown.length ? true : undefined}
                tabIndex={index >= shown.length ? -1 : undefined}
                ref={(node) => { nodes.current[index] = node; }}
              >
                <img
                  src={card.image}
                  alt=""
                  draggable={false}
                  decoding="async"
                  loading={eager.has(index % shown.length) ? 'eager' : 'lazy'}
                />
                <span className="tunnel-streak" data-streak aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="tunnel-glass left" aria-hidden="true" />
        <div className="tunnel-glass right" aria-hidden="true" />
      </div>
      <div className="tunnel-meta">
        <span>{reduced ? 'Library' : 'Drag to explore'}</span>
        <span>{shown.length} items</span>
      </div>
      <p className="hero-sub">Browse a library of UI kits, components and backgrounds. Preview them live, copy one prompt, and let your agent build it.</p>
      <div className="hero-cta">
        <a className="hero-primary" href="/pricing">Access Pro · ${price}/mo</a>
        <a className="hero-ghost" href="/components">Explore library →</a>
      </div>
    </section>
  );
}
