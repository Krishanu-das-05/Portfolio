'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import styles from './SplitHeading.module.css';

type Props = { text: string; id?: string; as?: 'h1' | 'h2'; className?: string };

/** Per-letter 3D twist when the heading scrolls into view. The full string stays in the DOM for screen readers. */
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
    <Tag ref={ref} id={id} className={`${styles.heading} ${className}`}>
      <span className="sr-only">{text}</span>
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
