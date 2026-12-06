'use client';

import { useEffect, useRef, useState } from 'react';
import { enabledSections, site } from '@/content/site';
import styles from './NowPlaying.module.css';

/** Sticky bar: the current section as name (feeling) and scroll progress (Method.dc.html). */
export function NowPlaying() {
  const [current, setCurrent] = useState(0);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      fill.current?.style.setProperty('transform', `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`);
      let sec = 0;
      enabledSections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < vh * 0.5) sec = i;
      });
      setCurrent(sec);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className={`${styles.bar} glass`}>
      <p className={styles.title}>
        <span className={styles.label}>{site.nowLabel}</span> <span className={styles.now}>{enabledSections[current]!.now}</span>
      </p>
      <div className={styles.track} aria-hidden="true">
        <div ref={fill} className={styles.fill} />
      </div>
    </div>
  );
}
