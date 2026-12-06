'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import styles from './SplitHeading.module.css';

type Props = { text: string; id?: string; as?: 'h1' | 'h2'; className?: string };

/** Per-letter 3D twist when the heading scrolls into view. Screen readers get the full string from aria-label. */
export function SplitHeading({ text, id, as: Tag = 'h2', className = '' }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.armed = '';
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.dataset.in = '';
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let i = 0;
  const words = text.split(' ');
  return (
    // One copy of the text only: the accessible name lives in aria-label and the split letters
    // are aria-hidden. A second, visually hidden copy made text readers see the heading twice.
    <Tag ref={ref} id={id} className={`${styles.heading} ${className}`} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <span key={wi} className={styles.word}>
            {[...w].map((ch) => (
              <span key={i} className={styles.ch} style={{ '--i': i++ } as CSSProperties}>
                {ch}
              </span>
            ))}
            {wi < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </Tag>
  );
}
