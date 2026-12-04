import { motion, useTransform, type MotionValue } from 'framer-motion';
import { components } from '../../../../content/components.manifest';
import { story } from '../../../../content/story';
import { LoopVideo } from '../../../media/LoopVideo';
import styles from '../ScrollStory.module.css';

const TILT = { rotateX: 10, rotateZ: -6, y: -30, scaleFrom: 1.12, scaleTo: 1.18 };

const pool = components.filter((item) => item.poster);
const glowcap = pool.find((item) => item.slug === 'glowcap') ?? pool[0];
const rest = pool.filter((item) => item.slug !== 'glowcap');
const tiles = Array.from({ length: 12 }, (_, index) => rest[index % rest.length]);
tiles[9] = glowcap;

type Props = { progress: MotionValue<number> };

export function LibraryCard({ progress }: Props) {
  const rotateX = useTransform(progress, (value) => Math.min(1, value / 0.36) * TILT.rotateX);
  const rotateZ = useTransform(progress, (value) => Math.min(1, value / 0.36) * TILT.rotateZ);
  const y = useTransform(progress, (value) => Math.min(1, value / 0.36) * TILT.y);
  const scale = useTransform(progress, (value) => {
    const p1 = Math.min(1, value / 0.36);
    return TILT.scaleFrom + p1 * (TILT.scaleTo - TILT.scaleFrom);
  });
  const blur = useTransform(progress, (value) => {
    const p1 = Math.min(1, value / 0.36);
    const base = 2 + p1 * 2;
    if (value <= 0.28) return base;
    if (value >= 0.38) return 8;
    return base + ((value - 0.28) / 0.1) * (8 - base);
  });
  const lift = useTransform(progress, (value) => {
    const p1 = Math.min(1, value / 0.36);
    if (p1 <= 0.45) return 0;
    if (p1 >= 0.9) return 1;
    return (p1 - 0.45) / 0.45;
  });
  const tileY = useTransform(lift, [0, 1], [0, -10]);
  const tileScale = useTransform(lift, [0, 1], [1, 1.05]);
  const backdrop = useTransform(blur, (value) => `blur(${value}px)`);

  return (
    <div className={styles.library}>
      <div className={styles.libraryFrame}>
        <motion.div className={styles.libraryGrid} style={{ rotateX, rotateZ, y, scale }}>
          {tiles.map((item, index) => {
            const highlighted = index === 9;
            return (
              <motion.div
                key={`${item.slug}-${index}`}
                className={highlighted ? styles.tileHot : styles.tile}
                style={highlighted ? { y: tileY, scale: tileScale, zIndex: 2 } : undefined}
              >
                {item.video ? (
                  <LoopVideo src={item.video} poster={item.poster} className={styles.tileMedia} />
                ) : item.poster ? (
                  <img className={styles.tileMedia} src={item.poster} alt="" />
                ) : (
                  <span className={styles.tileName}>{item.title}</span>
                )}
                {highlighted && (
                  <motion.span className={styles.tileLabel} style={{ opacity: lift }}>
                    {item.title}
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </motion.div>
        <motion.div className={styles.libraryBlur} style={{ backdropFilter: backdrop }} />
        <p className={styles.gridPill}>{story.gridPill}</p>
      </div>
    </div>
  );
}
