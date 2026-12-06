'use client';

import { releases } from '@/content/releases';
import { site } from '@/content/site';
import { useMode } from '@/lib/mode';
import { MODES } from '@/lib/modes';
import { usePads } from '@/lib/pads';
import styles from './NowPlaying.module.css';

/** A small pill, pointer-events none: the last release pad pressed and the render mode. */
export function NowPlaying() {
  const { sel } = usePads();
  const mode = useMode();
  const r = releases[sel]!;
  return (
    <div className={`${styles.now} glass`} aria-live="off">
      {site.nowLabel} · <b>{`${r.cat} ${r.name}`}</b> · <span>{site.modeNames[MODES.indexOf(mode)]}</span>
    </div>
  );
}
