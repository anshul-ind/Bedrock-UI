import { useEffect, useRef, useState } from 'react';

type Card = { href: string; image: string; title: string };

const SPEEDS = [-38, 52, -44];
const WIDTHS = [260, 320, 380];
const HEIGHTS = [180, 240, 200];

function size(row: number, index: number) {
  return {
    width: WIDTHS[(index + row) % WIDTHS.length],
    height: HEIGHTS[(index + row * 2) % HEIGHTS.length],
  };
}

export default function GalleryStage({ cards }: { cards: Card[] }) {
  const root = useRef<HTMLElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const cursor = useRef<HTMLDivElement>(null);
  const hoverTarget = useRef([1, 1, 1]);
  const [reduced, setReduced] = useState(false);
  const groups = [0, 1, 2].map((row) => cards.slice(row * 8, row * 8 + 8));

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const section = root.current;
    if (!section) return;
    const offsets = [0, 0, 0];
    const placed = [false, false, false];
    const ease = [1, 1, 1];
    let last = performance.now();
    let frame = 0;
    let running = false;
    let visible = true;

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      rows.current.forEach((row, index) => {
        if (!row) return;
        const span = row.scrollWidth / 2;
        if (span < 10) return;
        if (!placed[index]) {
          offsets[index] = SPEEDS[index] > 0 ? -span + index * 48 : -index * 90;
          placed[index] = true;
        }
        ease[index] += (hoverTarget.current[index] - ease[index]) * 0.08;
        offsets[index] += SPEEDS[index] * ease[index] * dt;
        if (SPEEDS[index] < 0 && offsets[index] <= -span) offsets[index] += span;
        if (SPEEDS[index] > 0 && offsets[index] >= 0) offsets[index] -= span;
        row.style.transform = `translate3d(${offsets[index]}px, 0, 0)`;
      });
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
    observer.observe(section);
    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    const enter = rows.current.map((row, index) => {
      const onEnter = () => { hoverTarget.current[index] = 0.15; };
      const onLeave = () => { hoverTarget.current[index] = 1; };
      row?.addEventListener('pointerenter', onEnter);
      row?.addEventListener('pointerleave', onLeave);
      return () => {
        row?.removeEventListener('pointerenter', onEnter);
        row?.removeEventListener('pointerleave', onLeave);
      };
    });
    document.addEventListener('visibilitychange', onVis);
    start();
    return () => {
      stop();
      enter.forEach((remove) => remove());
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced, cards]);

  const moveCursor = (event: React.PointerEvent<HTMLElement>) => {
    const node = cursor.current;
    if (!node || reduced) return;
    const card = (event.target as HTMLElement).closest('a');
    node.hidden = !card;
    node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
  };

  return (
    <section
      className={`gallery${reduced ? ' is-still' : ''}`}
      ref={root}
      aria-label="Gallery"
      onPointerMove={moveCursor}
      onPointerLeave={() => { if (cursor.current) cursor.current.hidden = true; }}
    >
      <div className="gallery-rows">
        {groups.map((group, row) => (
          <div
            key={row}
            className="gallery-row"
            ref={(node) => { rows.current[row] = node; }}
          >
            {[0, 1].map((copy) => group.map((card, index) => {
              const box = size(row, index);
              return (
                <a
                  key={`${copy}-${card.href}-${index}`}
                  href={card.href}
                  className={copy === 1 ? 'is-copy' : undefined}
                  aria-label={card.title}
                  aria-hidden={copy === 1 ? true : undefined}
                  tabIndex={copy === 1 ? -1 : undefined}
                  style={{ width: box.width, height: box.height }}
                >
                  <img src={card.image} alt="" draggable={false} />
                </a>
              );
            }))}
          </div>
        ))}
      </div>
      <div className="gallery-blur" aria-hidden="true">
        <i className="l" /><i className="r" /><i className="t" /><i className="b" />
      </div>
      <div className="view-cursor" ref={cursor} hidden>View</div>
    </section>
  );
}
