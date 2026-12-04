import { motion, useTransform, type MotionValue } from 'framer-motion';
import { components } from '../../../../content/components.manifest';
import { agentLines } from '../../../../content/story';
import { LoopVideo } from '../../../media/LoopVideo';
import styles from '../ScrollStory.module.css';

const glowcap = components.find((item) => item.slug === 'glowcap');

type Props = { local: MotionValue<number>; progress: MotionValue<number> };

export function AgentCard({ local, progress }: Props) {
  const preview = useTransform(progress, [0.75, 0.88], [0, 1], { clamp: true });
  const previewX = useTransform(preview, [0, 1], [24, 0]);

  return (
    <div className={styles.agentScene}>
      <div className={styles.terminal}>
        <header className={styles.termHead}>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>your agent</span>
        </header>
        <div className={styles.termBody}>
          {agentLines.map((line, index) => (
            <TermLine key={index} local={local} index={index} line={line} />
          ))}
        </div>
      </div>
      <motion.div className={styles.browser} style={{ opacity: preview, x: previewX }}>
        <header className={styles.browserHead}>
          <i />
          <span>localhost:5173</span>
        </header>
        <div className={styles.browserView}>
          {glowcap?.video && (
            <LoopVideo src={glowcap.video} poster={glowcap.poster} className={styles.browserVideo} />
          )}
        </div>
      </motion.div>
    </div>
  );
}

function TermLine({
  local,
  index,
  line,
}: {
  local: MotionValue<number>;
  index: number;
  line: (typeof agentLines)[number];
}) {
  const threshold = index < 7 ? (index / 7) * 0.6 : 0.65;
  const opacity = useTransform(local, [threshold, threshold + 0.045], [0, 1], { clamp: true });
  const caret = useTransform(local, (value) => {
    const visible = agentLines.map((_, i) => (i < 7 ? (i / 7) * 0.6 : 0.65));
    let active = 0;
    visible.forEach((mark, i) => {
      if (value >= mark) active = i;
    });
    return active === index ? 1 : 0;
  });

  return (
    <motion.p className={line.kind === 'ready' ? styles.termReady : styles.termLine} style={{ opacity }}>
      {line.kind === 'command' && <strong>› {line.text}</strong>}
      {line.kind === 'dim' && <span className={styles.termDim}>{line.text}</span>}
      {line.kind === 'write' && (
        <>
          <span className={styles.termDim}>write </span>
          <span>{index === 2 ? line.path : line.path.replace('src/components/glowcap/', '…/')}</span>
        </>
      )}
      {line.kind === 'ready' && (
        <>
          <span className={styles.termCheck}>✓ </span>
          {line.text}
        </>
      )}
      <motion.span className={styles.caret} style={{ opacity: caret }} />
    </motion.p>
  );
}
