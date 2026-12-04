import { motion, useTransform, type MotionValue } from 'framer-motion';
import { components } from '../../../../content/components.manifest';
import { glowcapPrompt } from '../../../../content/story';
import styles from '../ScrollStory.module.css';

const glowcap = components.find((item) => item.slug === 'glowcap');

type Props = { local: MotionValue<number> };

export function PromptCard({ local }: Props) {
  const copied = useTransform(local, [0.32, 0.4], [0, 1], { clamp: true });
  const copyOpacity = useTransform(copied, [0, 1], [1, 0]);
  const copiedOpacity = useTransform(copied, [0, 1], [0, 1]);

  return (
    <div className={styles.promptScene}>
      <div className={styles.promptPanel}>
        <header className={styles.promptHead}>
          <img
            className={styles.promptThumb}
            src={glowcap?.poster}
            alt=""
            width={88}
            height={56}
          />
          <div className={styles.promptTitles}>
            <p className={styles.promptEyebrow}>
              <Crown />
              {glowcapPrompt.eyebrow}
            </p>
            <p className={styles.promptName}>{glowcapPrompt.title}</p>
          </div>
          <span className={styles.copyButton}>
            <motion.span className={styles.copyLabel} style={{ opacity: copyOpacity }}>
              Copy prompt
            </motion.span>
            <motion.span className={styles.copiedLabel} style={{ opacity: copiedOpacity }}>
              <Check /> Copied
            </motion.span>
          </span>
        </header>
        <div className={styles.promptBody}>
          <p className={styles.promptHeading}>{glowcapPrompt.heading}</p>
          {glowcapPrompt.rows.map((row, index) => (
            <PromptRow key={row.path} local={local} index={index} path={row.path} lines={row.lines} last={index === glowcapPrompt.rows.length - 1} />
          ))}
        </div>
        <footer className={styles.promptFoot}>
          <span>{glowcapPrompt.footerLeft}</span>
          <span>{glowcapPrompt.footerRight}</span>
        </footer>
      </div>
    </div>
  );
}

function PromptRow({
  local,
  index,
  path,
  lines,
  last,
}: {
  local: MotionValue<number>;
  index: number;
  path: string;
  lines: number;
  last: boolean;
}) {
  const start = 0.1 + index * 0.06;
  const opacity = useTransform(local, [start, start + 0.08], [0, 1], { clamp: true });
  const x = useTransform(local, [start, start + 0.08], [-8, 0], { clamp: true });
  const highlight = useTransform(local, [0.48, 0.56], [0, 1], { clamp: true });
  const background = useTransform(highlight, [0, 1], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.04)']);

  return (
    <motion.p className={styles.promptRow} style={{ opacity, x, backgroundColor: last ? background : undefined }}>
      <span>
        <span className={styles.rowLabel}>## File: </span>
        <span className={styles.rowPath}>{path}</span>
      </span>
      <span className={styles.rowLines}>{lines} lines</span>
    </motion.p>
  );
}

function Crown() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M1.5 8.5 2.4 3.8 4.6 6.2 6 2.8l1.4 3.4 2.2-2.4.9 4.7H1.5Z" fill="currentColor" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2.5 7.2 5.4 10l6.1-6.2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
