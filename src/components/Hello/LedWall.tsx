'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/motion';
import styles from './Hello.module.css';

const STEP_MS = 1500;

/** Cycles the five rule words, then lands on the last one. Static under reduced motion. */
export function LedWall({ words }: { words: readonly string[] }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e?.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [reduced, inView, words.length]);

  const word = reduced ? words[words.length - 1] : words[i];
  // Decorative: the words repeat the five rules, so screen readers skip it entirely.
  return (
    <div ref={ref} className={styles.wall} aria-hidden="true">
      <span key={word} className={styles.word}>
        {word}
      </span>
    </div>
  );
}
