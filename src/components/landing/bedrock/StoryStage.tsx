import { useEffect, useRef, useState } from 'react';

type Hit = { image: string; title: string; category: string; pro: boolean };

const STEPS = [
  {
    title: 'Browse the library',
    body: 'UI kits, templates and design assets, reviewed by the Bedrock UI team.',
    chips: ['Assets', 'UI/UX', 'Code'],
    icon: 'search',
  },
  {
    title: 'Become a member',
    body: 'A monthly or yearly membership gives you the whole library, with a commercial license on every Bedrock UI product.',
    chips: ['Full access', 'Commercial license'],
    icon: 'crown',
  },
  {
    title: 'Download & build',
    body: 'Files ready to use, available as soon as your membership is active.',
    chips: ['.fig', '.zip'],
    icon: 'download',
  },
] as const;

function Icon({ name }: { name: string }) {
  if (name === 'crown') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 16.5 6.2 8l4.1 3.2L12 6l1.7 5.2L17.8 8 20 16.5H4Z" fill="currentColor" />
        <path d="M5 18.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'download') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v9m0 0 3.2-3.2M12 14 8.8 10.8M6 18.5h12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === 'shield') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4 6 6.5v5.2c0 3.4 2.4 6.4 6 7.3 3.6-.9 6-3.9 6-7.3V6.5L12 4Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m15.2 15.2 3.3 3.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function StoryStage({
  results,
  tiles,
  preview,
}: {
  results: Hit[];
  tiles: string[];
  preview: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [alive, setAlive] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [typed, setTyped] = useState('');
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(false);
  const playingRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const sync = (visible: boolean) => setAlive(visible && !document.hidden && !reduced);
    const observer = new IntersectionObserver(([entry]) => sync(entry.isIntersecting));
    observer.observe(node);
    const onVis = () => {
      const rect = node.getBoundingClientRect();
      sync(rect.bottom > 0 && rect.top < window.innerHeight);
    };
    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);
    node.addEventListener('pointerenter', onEnter);
    node.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      observer.disconnect();
      node.removeEventListener('pointerenter', onEnter);
      node.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  useEffect(() => {
    if (index !== 0 || !alive || reduced) return;
    const word = 'Glass';
    let count = 0;
    let mode: 'type' | 'hold' | 'clear' = 'type';
    let timer = 0;
    const tick = () => {
      if (mode === 'type') {
        count += 1;
        setTyped(word.slice(0, count));
        if (count >= word.length) mode = 'hold';
        timer = window.setTimeout(tick, 120);
        return;
      }
      if (mode === 'hold') {
        mode = 'clear';
        timer = window.setTimeout(tick, 900);
        return;
      }
      count = 0;
      setTyped('');
      mode = 'type';
      timer = window.setTimeout(tick, 280);
    };
    timer = window.setTimeout(tick, 280);
    return () => window.clearTimeout(timer);
  }, [index, alive, reduced]);

  useEffect(() => {
    if (index !== 1 || !alive || reduced) return;
    let timer = 0;
    let stopped = false;
    const cycle = () => {
      setPulse(true);
      setOpen(false);
      timer = window.setTimeout(() => {
        if (stopped) return;
        setPulse(false);
        setOpen(true);
        timer = window.setTimeout(() => {
          if (stopped) return;
          setOpen(false);
          timer = window.setTimeout(cycle, 500);
        }, 2200);
      }, 900);
    };
    cycle();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      setPulse(false);
      setOpen(false);
    };
  }, [index, alive, reduced]);

  const select = (next: number, focus = false) => {
    setIndex(next);
    setRun((value) => value + 1);
    if (focus) requestAnimationFrame(() => document.getElementById(`how-step-${next}`)?.focus());
  };

  const playing = alive && !hovered && !reduced;
  playingRef.current = playing;

  return (
    <section
      className={`story${playing ? '' : ' is-paused'}`}
      ref={root}
      aria-labelledby="how-heading"
    >
      <div className="story-copy">
        <p className="story-eyebrow">How it works</p>
        <h2 id="how-heading">From browse to build,<br />in minutes</h2>
        <p className="story-sub">Choose an asset, download it, and adapt it to your project. No waiting, no friction.</p>
        <div
          className="story-steps"
          role="tablist"
          aria-label="How it works"
          onKeyDown={(event) => {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            const forward = event.key === 'ArrowDown' || event.key === 'ArrowRight';
            select((index + (forward ? 1 : 2)) % 3, true);
          }}
        >
          {STEPS.map((step, stepIndex) => {
            const active = stepIndex === index;
            return (
              <button
                key={step.title}
                className={`step${active ? ' is-active' : ''}`}
                type="button"
                role="tab"
                id={`how-step-${stepIndex}`}
                aria-selected={active}
                aria-controls="how-stage"
                tabIndex={active ? 0 : -1}
                onClick={() => select(stepIndex)}
              >
                <span className="step-dot" />
                <span className="step-card">
                  <span className="step-icon"><Icon name={step.icon} /></span>
                  <strong className="step-title">{step.title}</strong>
                  <span className="step-body">
                    <span>
                      <span className="step-text">{step.body}</span>
                      <span className="step-chips">
                        {step.chips.map((chip) => <span key={chip}>{chip}</span>)}
                      </span>
                    </span>
                  </span>
                </span>
                {active && !reduced && (
                  <span
                    key={run}
                    className="step-progress"
                    onAnimationEnd={() => { if (playingRef.current) select((stepIndex + 1) % 3); }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="story-stage" id="how-stage" role="tabpanel" aria-labelledby={`how-step-${index}`}>
        <div className="story-frame">
          <div className={`story-view${index === 0 ? ' is-on' : ''}`}>
            <div className="story-search">
              <Icon name="search" />
              <span>{reduced ? 'Glass' : typed}</span>
              <i className="story-caret" />
              <em>esc</em>
            </div>
            <ul>
              {results.map((hit, hitIndex) => (
                <li key={hit.title} className={hitIndex === 0 ? 'is-on' : ''}>
                  <img src={hit.image} alt="" />
                  <span>
                    <strong>{hit.title}</strong>
                    <small>{hit.category}</small>
                  </span>
                  {(hitIndex === 0 || hit.pro) && <b>Pro</b>}
                </li>
              ))}
            </ul>
            <footer>
              <span>↑</span>
              <span>↓</span>
              <span>↵</span>
            </footer>
          </div>
          <div className={`story-view${index === 1 ? ' is-on' : ''}`}>
            <div className="story-member">
              <span className="step-icon is-solid"><Icon name="crown" /></span>
              <span>
                <strong>Full access</strong>
                <span className="story-license"><Icon name="shield" /> Commercial license</span>
              </span>
              <span className={`story-pro${pulse ? ' is-pulse' : ''}`}>Get Pro</span>
            </div>
            <div className={`story-tiles${open || reduced ? ' is-open' : ''}`}>
              {tiles.map((src, tileIndex) => (
                <span key={src} style={{ ['--n' as string]: tileIndex }}>
                  <img src={src} alt="" />
                  <i aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>
          <div className={`story-view${index === 2 ? ' is-on' : ''}`}>
            <img className="story-preview" src={preview} alt="" />
            <div className="story-file">
              <strong>Crest Water Hero</strong>
              <small>Code</small>
              <span className="story-download"><Icon name="download" /> Download</span>
            </div>
            <div className="story-zip">
              <span>crest-water-hero.zip</span>
              <i />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
