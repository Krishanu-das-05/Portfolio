'use client';

import { useState, type KeyboardEvent } from 'react';
import { beatNames, tracks as allTracks, type TrackKey } from '@/content/tracks';
import { pulse } from '@/gl/bus';
import styles from './Track.module.css';

const LAST = beatNames.length - 1;

/**
 * Deep tracks (design/prototypes/Track.dc.html): two builds, seven beat cards stacked in
 * depth. The current card is in front, the next three sit behind it, past cards fly up and out.
 */
export function Track({ only }: { only?: TrackKey } = {}) {
  const tracks = only ? allTracks.filter((t) => t.key === only) : allTracks;
  const [k, setK] = useState(0);
  const [b, setB] = useState(0);
  const tr = tracks[k]!;

  const go = (i: number, beat = true) => {
    setB(Math.max(0, Math.min(LAST, i)));
    if (beat) pulse();
  };

  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d || (e.target as HTMLElement).closest('[data-tracktabs]')) return;
    e.preventDefault();
    go(b + d);
  };

  return (
    <div className={styles.track} onKeyDown={onKey}>
      <div className={styles.bar}>
        <div className={styles.group} role="group" aria-label="Track" data-tracktabs style={tracks.length < 2 ? { display: "none" } : undefined}>
          {tracks.map((t, i) => (
            <button
              key={t.key}
              type="button"
              className={styles.tb}
              aria-pressed={i === k}
              onClick={() => {
                setK(i);
                go(0, false);
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className={styles.group}>
          <button type="button" className={styles.tb} aria-label="Previous beat" onClick={() => go(b - 1)}>
            ◀
          </button>
          <button type="button" className={`${styles.tb} ${styles.go}`} aria-label="Next beat" onClick={() => go(b + 1)}>
            NEXT BEAT ▶
          </button>
        </div>
      </div>

      <div className={styles.beats}>
        <div className={styles.fill} style={{ width: `${((b + 1) / beatNames.length) * 100}%` }} aria-hidden="true" />
        {beatNames.map((n, i) => (
          <button key={n} type="button" className={styles.bt} aria-pressed={i === b} data-past={i <= b || undefined} onClick={() => go(i, false)}>
            0{i + 1} {n}
          </button>
        ))}
      </div>

      <div className={styles.cards} aria-live="polite">
        {tr.beats.map((beat, i) => {
          const d = i - b;
          const front = d === 0;
          return (
            <article
              key={`${tr.key}-${i}`}
              className={`${styles.card} glass`}
              data-front={front || undefined}
              aria-hidden={!front}
              inert={!front}
              style={{
                zIndex: 20 - Math.abs(d),
                borderColor: front ? 'var(--ac)' : 'var(--line)',
                transform: front ? 'none' : d > 0 ? `translateZ(${-d * 140}px) translateY(${-d * 28}px) rotateX(8deg)` : 'translateZ(160px) translateY(120%) rotateX(-30deg)',
                opacity: front ? 1 : d > 0 && d < 4 ? Math.max(0.15, 0.6 - d * 0.15) : 0,
                filter: `blur(${front ? 0 : Math.min(6, Math.abs(d) * 2)}px)`,
              }}
            >
              <div className={styles.copy}>
                <p className={styles.k}>
                  0{i + 1} · {beat.name}
                </p>
                <h3 className={styles.hd}>{beat.head}</h3>
                <ul className={styles.pts}>
                  {beat.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              {beat.ascii && (
                <pre className={styles.art} aria-hidden="true">
                  {beat.ascii}
                </pre>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
