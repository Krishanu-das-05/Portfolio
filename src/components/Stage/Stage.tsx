'use client';

import { useEffect, useRef } from 'react';
import { setTunnel } from '@/gl/bus';
import { useTunnel } from '@/gl/useTunnel';
import { getMode } from '@/lib/mode';
import { MODES } from '@/lib/modes';
import { clamp, smoothstep, useReducedMotion, whenIdle } from '@/lib/motion';
import { startFlatline, type FlatlineCtl } from '../Flatline/engine';
import styles from './Stage.module.css';

/**
 * The fixed visual layer: the Flatline (2D canvas) over the hero, cross-fading by scroll
 * into the WebGL tunnel that sits behind every section after it. Scroll mapping from
 * design/reference-source/site.src.html. With `hero={false}` the tunnel shows from the start.
 */
export function Stage({ word, hero = true }: { word?: string; hero?: boolean }) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const tunnelCv = useRef<HTMLCanvasElement>(null);
  const flatCv = useRef<HTMLCanvasElement>(null);
  const flat = useRef<FlatlineCtl | null>(null);

  useTunnel(tunnelCv, reduced);

  useEffect(() => {
    const cv = flatCv.current;
    if (!hero || !word || !cv) return;
    const html = document.documentElement;
    const family = getComputedStyle(html).getPropertyValue('--font-display').trim() || "'Inter Tight'";
    const cancel = whenIdle(() => {
      flat.current = startFlatline(cv, { reduced, family, word, onForm: (f) => (html.dataset.formed = f ? '1' : '') });
    });
    return () => {
      cancel();
      flat.current?.destroy();
      flat.current = null;
    };
  }, [hero, reduced, word]);

  useEffect(() => {
    setTunnel({ mode: MODES.indexOf(getMode()) });
    const html = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const p = hero ? clamp(y / (vh * 0.85)) : 1;
      const fo = hero ? 1 - smoothstep(0.3, 0.85, p) : 0;
      root.current?.style.setProperty('--fo', fo.toFixed(3));
      html.style.setProperty('--name-in', smoothstep(0.05, 0.32, p).toFixed(3));
      html.style.setProperty('--hint', fo > 0.5 ? '1' : '0');
      flat.current?.setDive(smoothstep(0, 0.85, p));
      flat.current?.setActive(fo > 0.01);
      setTunnel({ visible: fo < 0.99, scroll: clamp(y / Math.max(1, document.documentElement.scrollHeight - vh)) });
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
  }, [hero]);

  return (
    <div ref={root} className={styles.stage} style={{ ['--fo' as string]: hero ? 1 : 0 }} aria-hidden="true">
      <div className={styles.fallback} />
      <canvas ref={tunnelCv} className={styles.tunnel} />
      <div className={styles.dim} />
      {hero && <canvas ref={flatCv} className={styles.flat} />}
    </div>
  );
}
