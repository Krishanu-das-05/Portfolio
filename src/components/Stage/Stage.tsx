'use client';

import { useEffect, useRef } from 'react';
import { setTunnel } from '@/gl/bus';
import { useTunnel } from '@/gl/useTunnel';
import { getMode } from '@/lib/mode';
import { MODES } from '@/lib/modes';
import { clamp, useReducedMotion, whenIdle } from '@/lib/motion';
import { startFlatline, type FlatlineCtl } from '../Flatline/engine';
import styles from './Stage.module.css';

/** Hero scroll fraction at which the flatline hands over to the tunnel (0.6 s cross-fade in CSS). */
const HANDOFF = 0.85;

/**
 * The fixed visual layer behind the page: the Flatline (2D canvas) under the
 * hero, then one sticky WebGL tunnel for every section after it.
 */
export function Stage({ word }: { word: string }) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const tunnelCv = useRef<HTMLCanvasElement>(null);
  const flatCv = useRef<HTMLCanvasElement>(null);
  const flat = useRef<FlatlineCtl | null>(null);

  useTunnel(tunnelCv, reduced);

  useEffect(() => {
    const cv = flatCv.current;
    if (!cv) return;
    const family = getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim() || "'Inter Tight'";
    const cancel = whenIdle(() => {
      flat.current = startFlatline(cv, { reduced, family, word });
    });
    return () => {
      cancel();
      flat.current?.destroy();
      flat.current = null;
    };
  }, [reduced, word]);

  useEffect(() => {
    setTunnel({ mode: MODES.indexOf(getMode()) });
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const p = y / vh;
      const max = document.documentElement.scrollHeight - vh;
      root.current?.setAttribute('data-stage', p > HANDOFF ? 'tunnel' : 'hero');
      flat.current?.setDive(clamp(p));
      flat.current?.setActive(p < 1.05);
      setTunnel({ visible: p > 0.5, scroll: clamp((y - vh) / Math.max(1, max - vh)) });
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
    <div ref={root} className={styles.stage} data-stage="hero" aria-hidden="true">
      <div className={styles.fallback} />
      <canvas ref={tunnelCv} className={styles.tunnel} />
      <div className={styles.dim} />
      <canvas ref={flatCv} className={styles.flat} />
    </div>
  );
}
