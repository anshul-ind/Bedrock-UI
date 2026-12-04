import { type ReactNode } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { story } from '../../../content/story';
import { AgentCard } from './cards/AgentCard';
import { LibraryCard } from './cards/LibraryCard';
import { PromptCard } from './cards/PromptCard';
import { StoryStep } from './StoryStep';
import { StoryTimeline } from './StoryTimeline';
import { useStoryProgress } from './useStoryProgress';
import styles from './ScrollStory.module.css';

export default function ScrollStory() {
  const { ref, progress, step, locals, line } = useStoryProgress();
  const done = useMotionValue(1);
  const fade1 = useTransform(progress, [0.28, 0.38], [1, 0], { clamp: true });
  const fade2 = useTransform(progress, [0.28, 0.38, 0.62, 0.72], [0, 1, 1, 0]);
  const fade3 = useTransform(progress, [0.62, 0.72], [0, 1], { clamp: true });

  return (
    <section className={styles.story} id="how-it-works" aria-label="How it works">
      <div className={styles.motion}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>{story.eyebrow}</p>
          <h2>
            {story.headline}
            <span>{story.headlineMuted}</span>
          </h2>
          <p className={styles.sub}>{story.sub}</p>
        </header>

        <div className={styles.pin} ref={ref}>
          <div className={styles.sticky}>
            <div className={styles.layout}>
              <StoryTimeline step={step} line={line} />
              <div className={styles.stepper}>
                <ol>
                  {story.steps.map((item, index) => (
                    <li key={item.n} data-state={index === step ? 'active' : index < step ? 'passed' : 'idle'}>
                      <span>{index < step ? '✓' : item.n}</span>
                      {item.title}
                    </li>
                  ))}
                </ol>
                <p>{story.steps[step].body}</p>
              </div>
              <StoryStage>
                <motion.div className={styles.layer} style={{ opacity: fade1 }}>
                  <LibraryCard progress={progress} />
                </motion.div>
                <motion.div className={styles.layer} style={{ opacity: fade2 }}>
                  <PromptCard local={locals[1]} />
                </motion.div>
                <motion.div className={styles.layer} style={{ opacity: fade3 }}>
                  <AgentCard local={locals[2]} progress={progress} />
                </motion.div>
              </StoryStage>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.still}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>{story.eyebrow}</p>
          <h2>
            {story.headline}
            <span>{story.headlineMuted}</span>
          </h2>
          <p className={styles.sub}>{story.sub}</p>
        </header>
        <ol className={styles.stillList}>
          {story.steps.map((item, index) => (
            <li key={item.n}>
              <StoryStep index={index} active={-1} showBody plain />
              <StoryStage>
                <div className={styles.layer}>
                  {index === 0 && <LibraryCard progress={done} />}
                  {index === 1 && <PromptCard local={done} />}
                  {index === 2 && <AgentCard local={done} progress={done} />}
                </div>
              </StoryStage>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StoryStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const mobile = window.matchMedia('(max-width: 767px)').matches;
      const canvasW = mobile ? 360 : 880;
      const canvasH = mobile ? 440 : 540;
      const rect = el.getBoundingClientRect();
      const next = Math.min(rect.width / canvasW, rect.height / canvasH);
      setScale(Number.isFinite(next) && next > 0 ? next : 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div className={styles.stage} ref={ref}>
      <div className={styles.canvas} style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
