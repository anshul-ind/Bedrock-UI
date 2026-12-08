import { useEffect, useRef } from 'react';

const playing = new Set<HTMLVideoElement>();
const MAX_PLAYING = 6;

type Props = {
  src: string;
  poster: string;
  className?: string;
};

/** Plays only while on screen, and never more than six clips at once. */
export function LoopVideo({ src, poster, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          if (playing.size >= MAX_PLAYING && !playing.has(video)) return;
          playing.add(video);
          video.play().catch(() => {
            playing.delete(video);
          });
        } else {
          playing.delete(video);
          video.pause();
        }
      },
      { threshold: [0, 0.3, 0.6] },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      playing.delete(video);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
