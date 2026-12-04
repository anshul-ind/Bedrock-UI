import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { site } from '../../config/site';
import { components, type ComponentItem } from '../../content/components.manifest';
import styles from './ParallaxGallery.module.css';

const DURATIONS = [78, 96, 70, 110];

function rowsOf(items: ComponentItem[]) {
  const rows: ComponentItem[][] = [[], [], [], []];
  items.forEach((item, index) => rows[index % rows.length].push(item));
  return rows;
}

export default function ParallaxGallery() {
  const ref = useRef<HTMLElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30]);
  const rows = rowsOf(components);
  const videoSlugs = new Set(components.filter((item) => item.video).slice(0, 6).map((item) => item.slug));

  useEffect(() => {
    const root = ref.current;
    const plane = wall.current;
    if (!root || !plane || reduce) return;
    const tracks = [...plane.querySelectorAll<HTMLElement>('[data-track]')];
    const rate = (value: number) => {
      tracks.forEach((track) => track.getAnimations().forEach((animation) => {
        animation.playbackRate = value;
      }));
    };
    const observer = new IntersectionObserver(([entry]) => {
      tracks.forEach((track) => {
        track.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
      });
      root.querySelectorAll('video').forEach((video) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      });
    });
    observer.observe(root);
    const slow = () => rate(0.25);
    const restore = () => rate(1);
    root.addEventListener('mouseenter', slow);
    root.addEventListener('mouseleave', restore);
    return () => {
      observer.disconnect();
      root.removeEventListener('mouseenter', slow);
      root.removeEventListener('mouseleave', restore);
    };
  }, [reduce]);

  return (
    <section className={styles.section} ref={ref} aria-labelledby="library-title">
      <motion.div className={styles.wall} ref={wall} style={{ y }} aria-hidden="true">
        {rows.map((row, index) => (
          <div
            className={styles.track}
            data-track=""
            key={index}
            style={reduce ? undefined : { animationDuration: `${DURATIONS[index]}s`, animationDirection: index % 2 ? 'reverse' : 'normal' }}
          >
            {[0, 1].map((copy) => (
              <div className={styles.set} key={copy}>
                {row.map((item) => (
                  <figure className={styles.card} key={`${copy}-${item.slug}`}>
                    <Media item={item} play={copy === 0 && !reduce && videoSlugs.has(item.slug)} />
                  </figure>
                ))}
              </div>
            ))}
          </div>
        ))}
      </motion.div>
      <div className={styles.fadeTop} aria-hidden="true" />
      <div className={styles.fadeBottom} aria-hidden="true" />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.copy}>
        <h2 id="library-title">
          {site.brand} <span>{site.gallery.chip}</span>
        </h2>
        <p>{site.gallery.sentence}</p>
        <a href="/components">{site.gallery.cta}</a>
        <small>{site.gallery.caption}</small>
      </div>
    </section>
  );
}

function Media({ item, play }: { item: ComponentItem; play: boolean }) {
  if (play && item.video) {
    return <video className={styles.media} src={item.video} poster={item.poster} muted loop playsInline preload="metadata" />;
  }
  return <img className={styles.media} src={item.poster} alt="" loading="lazy" />;
}
