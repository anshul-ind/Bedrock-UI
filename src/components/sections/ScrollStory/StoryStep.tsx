import { story } from '../../../content/story';
import styles from './ScrollStory.module.css';

type Props = {
  index: number;
  active: number;
  showBody: boolean;
  plain?: boolean;
};

export function StoryStep({ index, active, showBody, plain = false }: Props) {
  const step = story.steps[index];
  const state = plain ? 'plain' : index === active ? 'active' : index < active ? 'passed' : 'idle';
  const Tag = plain ? 'div' : 'li';
  return (
    <Tag className={styles.step} data-state={state} aria-current={!plain && index === active ? 'step' : undefined}>
      <span className={styles.node}>{state === 'passed' ? '✓' : step.n}</span>
      <div>
        <h3>{step.title}</h3>
        {showBody && <p>{step.body}</p>}
      </div>
    </Tag>
  );
}
