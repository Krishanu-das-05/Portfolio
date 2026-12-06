'use client';

import { useEffect, useRef, useState } from 'react';
import { releases } from '@/content/releases';
import { site } from '@/content/site';
import { useMode } from '@/lib/mode';
import { MODES } from '@/lib/modes';
import { usePads } from '@/lib/pads';
import styles from './NowPlaying.module.css';

/** Within this distance of the page end the pill fades out, clearing the hello links. */
const END_PX = 320;

/**
 * A small pill, pointer-events none: the last release pad pressed and the render mode.
 * It fades near the page end and whenever it would sit over a [data-avoid-np] element
 * (the mix grid, the hello links).
 */
export function NowPlaying() {
  const { sel } = usePads();
  const mode = useMode();
  const el = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const r = releases[sel]!;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const pill = el.current?.getBoundingClientRect();
      if (!pill) return;
      const nearEnd = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - END_PX;
      const overlaps = [...document.querySelectorAll('[data-avoid-np]')].some((n) => {
        const b = n.getBoundingClientRect();
        return b.left < pill.right && b.right > pill.left && b.top < pill.bottom + 8 && b.bottom > pill.top - 8;
      });
      setHidden(nearEnd || overlaps);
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
    <div ref={el} className={`${styles.now} glass`} data-hidden={hidden || undefined} aria-live="off">
      {site.nowLabel} · <b>{`${r.cat} ${r.name}`}</b> · <span>{site.modeNames[MODES.indexOf(mode)]}</span>
    </div>
  );
}
