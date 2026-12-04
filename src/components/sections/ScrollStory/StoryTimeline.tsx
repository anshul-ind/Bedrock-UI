import { motion, type MotionValue } from 'framer-motion';
import { story } from '../../../content/story';
import { StoryStep } from './StoryStep';
import styles from './ScrollStory.module.css';

type Props = {
  step: number;
  line: MotionValue<number>;
};

export function StoryTimeline({ step, line }: Props) {
  return (
    <div className={styles.timeline}>
      <div className={styles.track} aria-hidden="true">
        <motion.span className={styles.trackFill} style={{ scaleY: line }} />
      </div>
      <ol>
        {story.steps.map((item, index) => (
          <StoryStep key={item.n} index={index} active={step} showBody />
        ))}
      </ol>
    </div>
  );
}
