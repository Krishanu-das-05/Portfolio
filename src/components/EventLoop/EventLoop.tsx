'use client';

import { useState } from 'react';
import { eventLoop, variants } from '@/content/eventloop';
import { pulse } from '@/gl/bus';
import styles from '../Explainer/Explainer.module.css';

/**
 * The blocking call (design/prototypes/EventLoop.dc.html): one FastAPI endpoint three ways,
 * four requests on a 0–900 ms timeline. Blocking serialises them; await and to_thread overlap.
 */
export function EventLoop() {
  const [k, setK] = useState(0);
  const v = variants[k]!;
  const col = `var(--${v.accent})`;
  const { callMs, spanMs } = eventLoop;
  const pct = (ms: number) => `${(ms / spanMs) * 100}%`;

  return (
    <div className={`${styles.xp} glass`} id="eventloop">
      <p className={styles.lab}>{eventLoop.label}</p>
      <div className={styles.tabs} role="group" aria-label="Variant">
        {variants.map((x, i) => (
          <button
            key={x.key}
            type="button"
            className={styles.tb}
            aria-pressed={i === k}
            onClick={() => {
              setK(i);
              pulse();
            }}
          >
            {x.label}
          </button>
        ))}
      </div>
      <pre className={styles.code} aria-label="Code">
        {eventLoop.code.head}
        <span style={{ color: col }}>{v.code}</span>
        {eventLoop.code.tail}
      </pre>
      <p className={styles.sublab}>{eventLoop.timeline}</p>
      <div>
        {[0, 1, 2, 3].map((i) => {
          const start = v.key === 'block' ? i * callMs : i * 2;
          return (
            <div key={i} className={styles.rq}>
              <span className={styles.name}>
                {eventLoop.req} {i + 1}
              </span>
              <div className={styles.tr} aria-hidden="true">
                <div className={`${styles.bar} ${styles.wait}`} style={{ left: 0, width: pct(start) }} />
                <div className={styles.bar} style={{ left: pct(start), width: pct(callMs), background: col }} />
              </div>
              <span className={styles.ms}>
                {start + callMs} {eventLoop.ms}
              </span>
            </div>
          );
        })}
      </div>
      <p className={styles.note} aria-live="polite">
        {v.note}
      </p>
    </div>
  );
}
