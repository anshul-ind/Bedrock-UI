import { useScroll, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { useRef, useState } from 'react';

const EDGES = [0.33, 0.66];

/** Stay on the current step until progress clears the boundary by 0.02. */
export function stepFromProgress(progress: number, current: number) {
  const raw = progress < EDGES[0] ? 0 : progress < EDGES[1] ? 1 : 2;
  if (raw === current) return current;
  if (raw > current) {
    const edge = EDGES[current] ?? 1;
    if (progress < edge + 0.02) return current;
  } else {
    const edge = EDGES[raw] ?? 0;
    if (progress > edge - 0.02) return current;
  }
  return raw;
}

export function useStoryProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = stepFromProgress(value, stepRef.current);
    if (next === stepRef.current) return;
    stepRef.current = next;
    setStep(next);
  });

  const local1 = useTransform(scrollYProgress, [0.33, 0.66], [0, 1], { clamp: true });
  const local2 = useTransform(scrollYProgress, [0.66, 1], [0, 1], { clamp: true });
  const line = useTransform(scrollYProgress, [0, 0.66], [0, 1], { clamp: true });

  return { ref, progress: scrollYProgress, step, locals: [scrollYProgress, local1, local2] as MotionValue<number>[], line };
}
