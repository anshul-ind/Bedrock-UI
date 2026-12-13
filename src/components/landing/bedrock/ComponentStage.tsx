import { useEffect, useRef, useState, type RefObject } from 'react';

type Clip = {
  href: string;
  title: string;
  poster: string;
  video: string;
  category: string;
};

const ROTATE = ['Browse', 'Preview', 'Export'];
const SCRAMBLE = ['Prompt', 'Component', 'Background'];
const BUTTONS = ['shine', 'ripple', 'morph'] as const;

function useAlive(node: RefObject<HTMLElement | null>) {
  const [alive, setAlive] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const root = node.current;
    if (!root) return;
    const sync = (visible: boolean) => setAlive(visible && !document.hidden && !reduced);
    const observer = new IntersectionObserver(([entry]) => sync(entry.isIntersecting));
    observer.observe(root);
    const onVis = () => {
      const rect = root.getBoundingClientRect();
      sync(rect.bottom > 0 && rect.top < window.innerHeight);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [node, reduced]);

  return { alive: alive && !reduced, reduced };
}

function scramble(target: string) {
  const glyphs = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  return target
    .split('')
    .map((letter) => (letter === ' ' ? ' ' : glyphs[Math.floor(Math.random() * glyphs.length)]))
    .join('');
}

export default function ComponentStage({ clips }: { clips: Clip[] }) {
  const root = useRef<HTMLElement>(null);
  const { alive, reduced } = useAlive(root);
  const [word, setWord] = useState(0);
  const [phrase, setPhrase] = useState(0);
  const [shown, setShown] = useState(SCRAMBLE[0]);
  const [mode, setMode] = useState<(typeof BUTTONS)[number]>('shine');
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const videos = root.current?.querySelectorAll('video') ?? [];
    videos.forEach((video) => {
      if (alive && !hovered && !reduced) video.play().catch(() => {});
      else video.pause();
    });
  }, [alive, hovered, reduced]);

  useEffect(() => {
    if (!alive) return;
    const id = window.setInterval(() => setWord((value) => (value + 1) % ROTATE.length), 2200);
    return () => window.clearInterval(id);
  }, [alive]);

  useEffect(() => {
    if (!alive) return;
    let frame = 0;
    let timer = 0;
    const tick = () => {
      frame += 1;
      if (frame < 12) {
        setShown(scramble(SCRAMBLE[phrase]));
        timer = window.setTimeout(tick, 50);
        return;
      }
      setShown(SCRAMBLE[phrase]);
      timer = window.setTimeout(() => {
        frame = 0;
        setPhrase((value) => (value + 1) % SCRAMBLE.length);
      }, 1400);
    };
    timer = window.setTimeout(tick, 700);
    return () => window.clearTimeout(timer);
  }, [alive, phrase]);

  useEffect(() => {
    if (!alive) return;
    const id = window.setInterval(() => {
      setMode((value) => BUTTONS[(BUTTONS.indexOf(value) + 1) % BUTTONS.length]);
    }, 2400);
    return () => window.clearInterval(id);
  }, [alive]);

  return (
    <section
      className={`band${alive ? '' : ' is-paused'}`}
      ref={root}
      aria-labelledby="components-heading"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="band-copy">
        <h2 id="components-heading">Components</h2>
        <p>Interactive pieces you can configure in the browser and export as a prompt.</p>
      </div>
      <div className="card-grid">
        <a className="piece" href="/components">
          <div className="piece-media fx">
            <span className="fx-shimmer">Ship the next screen.</span>
          </div>
          <div className="piece-body">
            <strong>Shimmer</strong>
            <span className="piece-meta"><span className="piece-chip">Text</span></span>
          </div>
        </a>
        <a className="piece" href="/components">
          <div className="piece-media fx">
            <span className="fx-scramble">{reduced ? SCRAMBLE[0] : shown}</span>
          </div>
          <div className="piece-body">
            <strong>Scramble</strong>
            <span className="piece-meta"><span className="piece-chip">Text</span></span>
          </div>
        </a>
        <a className="piece" href="/components">
          <div className="piece-media fx">
            <span className="fx-rotate">{reduced ? ROTATE[0] : ROTATE[word]}</span>
          </div>
          <div className="piece-body">
            <strong>Rotating word</strong>
            <span className="piece-meta"><span className="piece-chip">Text</span></span>
          </div>
        </a>
        {clips.map((clip) => (
          <a className="piece" href={clip.href} key={clip.href}>
            <div className="piece-media">
              <video muted playsInline loop poster={clip.poster} src={clip.video} />
            </div>
            <div className="piece-body">
              <strong>{clip.title}</strong>
              <span className="piece-meta"><span className="piece-chip">{clip.category}</span></span>
            </div>
          </a>
        ))}
        <a className="piece" href="/components">
          <div className="piece-media fx">
            <span className={`fx-button is-${reduced ? 'shine' : mode}`}>
              {mode === 'morph' && !reduced ? 'Morph' : mode === 'ripple' && !reduced ? 'Ripple' : 'Shine'}
              <i />
            </span>
          </div>
          <div className="piece-body">
            <strong>Buttons</strong>
            <span className="piece-meta"><span className="piece-chip">Motion</span></span>
          </div>
        </a>
      </div>
      <a className="band-pill" href="/components">Explore all</a>
    </section>
  );
}
