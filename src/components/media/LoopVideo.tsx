import { useEffect, useRef } from 'react';

const playing = new Set<HTMLVideoElement>();
const waiting = new Set<HTMLVideoElement>();
const MAX_PLAYING = 4;

function pump() {
  for (const video of waiting) {
    if (playing.size >= MAX_PLAYING) break;
    waiting.delete(video);
    if (!video.isConnected || document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) continue;
    playing.add(video);
    video.play().catch(() => {
      playing.delete(video);
      pump();
    });
  }
}

type Props = {
  src: string;
  poster: string;
  className?: string;
};

/** Plays only while on screen, and never more than four clips at once. */
export function LoopVideo({ src, poster, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !document.hidden && !reduced.matches) {
          if (playing.has(video)) return;
          waiting.add(video);
          pump();
        } else {
          waiting.delete(video);
          playing.delete(video);
          video.pause();
          pump();
        }
      },
      { rootMargin: `${window.innerHeight}px 0px`, threshold: 0 },
    );
    observer.observe(video);
    const onVisibility = () => {
      if (document.hidden) {
        video.pause();
        playing.delete(video);
      } else if (!reduced.matches) {
        const rect = video.getBoundingClientRect();
        if (rect.bottom > -innerHeight && rect.top < innerHeight * 2) waiting.add(video);
      }
      pump();
    };
    const onMotion = () => {
      if (reduced.matches) {
        waiting.delete(video);
        playing.delete(video);
        video.pause();
      } else {
        waiting.add(video);
      }
      pump();
    };
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onMotion);
      waiting.delete(video);
      playing.delete(video);
      video.pause();
      pump();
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
