import { type ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { useMotionValue, useTransform } from 'framer-motion';
import { story } from '../../../content/story';
import { AgentCard } from './cards/AgentCard';
import { LibraryCard } from './cards/LibraryCard';
import { PromptCard } from './cards/PromptCard';
import { StoryStep } from './StoryStep';
import styles from './ScrollStory.module.css';

export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const progress = useMotionValue(0);
  const [step, setStep] = useState(0);
  const done = useMotionValue(1);
  const local1 = useTransform(progress, [1 / 3, 2 / 3], [0, 1], { clamp: true });
  const local2 = useTransform(progress, [2 / 3, 1], [0, 1], { clamp: true });

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const pin = el.querySelector<HTMLElement>(`.${styles.pin}`);
      const rect = pin?.getBoundingClientRect() ?? el.getBoundingClientRect();
      const value = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches
        ? Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)))
        : 0;
      progress.set(value);
      const active = Math.min(2, Math.floor(value * 3));
      el.dataset.step = String(active + 1);
      // Used by the CSS to drift the library tiles while you scroll.
      el.style.setProperty('--p', value.toFixed(4));
      setStep(active);
      if (line.current) line.current.style.transform = `scaleY(${Math.min(1, value / (2 / 3))})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    motionQuery.addEventListener('change', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      motionQuery.removeEventListener('change', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [progress]);

  return (
    <section ref={root} className={styles.story} id="how-it-works" aria-label="How it works" data-step="1">
      {/* The heading sits outside the pinned area, so it scrolls away first. */}
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{story.eyebrow}</p>
        <h2>{story.headline}<span>{story.headlineMuted}</span></h2>
        <p className={styles.sub}>{story.sub}</p>
      </header>

      <div className={styles.pin}>
        <div className={styles.sticky}>
          <div className={styles.pinContent}>
            <div className={styles.layout}>
              <div className={styles.timeline}>
                <div className={styles.track} aria-hidden="true"><span ref={line} className={styles.trackFill} /></div>
                <ol>{story.steps.map((item, index) => <StoryStep key={item.n} index={index} active={step} showBody />)}</ol>
              </div>
              <div className={styles.visuals}>
                {story.steps.map((item, index) => (
                  <StoryStage key={item.n} active={index === step}>
                    <div className={styles.layer}>
                      {index === 0 ? (
                        <LibraryCard progress={progress} />
                      ) : index === 1 ? (
                        <PromptCard local={local1} />
                      ) : (
                        <AgentCard local={local2} progress={progress} />
                      )}
                    </div>
                  </StoryStage>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ol className={styles.mobileList}>
        {story.steps.map((item, index) => (
          <li key={item.n}>
            <StoryStep index={index} active={-1} showBody plain />
            <StoryStage active>
              <div className={styles.layer}>
                {index === 0 ? <LibraryCard progress={done} /> : index === 1 ? <PromptCard local={done} /> : <AgentCard local={done} progress={done} />}
              </div>
            </StoryStage>
          </li>
        ))}
      </ol>
    </section>
  );
}

function StoryStage({ children, active }: { children: ReactNode; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const next = Math.min(rect.width / 880, rect.height / 540);
      setScale(Number.isFinite(next) && next > 0 ? next : 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={`${styles.stage} ${active ? styles.activeVisual : ''}`} ref={ref} aria-hidden={!active}>
      <div className={styles.canvas} style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>{children}</div>
    </div>
  );
}