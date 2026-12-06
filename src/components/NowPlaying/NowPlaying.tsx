'use client';

import { useEffect, useRef, useState } from 'react';
import { enabledSections } from '@/content/site';
import styles from './NowPlaying.module.css';

export function NowPlaying() {
  const [current, setCurrent] = useState(0);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = enabledSections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(enabledSections.findIndex((s) => s.id === e.target.id));
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    els.forEach((el) => io.observe(el));

    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      fill.current?.style.setProperty('transform', `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const s = enabledSections[Math.max(0, current)]!;
  return (
    <div className={`${styles.bar} glass`}>
      <p className={styles.title}>
        <span className="sr-only">Now playing: </span>
        <span className={styles.num}>{s.num}</span> {s.name}
        {s.feeling && <span className={styles.feeling}> ({s.feeling})</span>}
      </p>
      <div className={styles.track} aria-hidden="true">
        <div ref={fill} className={styles.fill} />
      </div>
    </div>
  );
}
