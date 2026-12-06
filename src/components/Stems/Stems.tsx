'use client';

import { useState } from 'react';
import { nodes, numbers, scenarios, stems } from '@/content/stems';
import { pulse } from '@/gl/bus';
import styles from './Stems.module.css';

/**
 * The URL shortener, solo a path like a stem (design/prototypes/Stems.dc.html).
 * Each scenario lights only the nodes it touches; wires run where both ends are on.
 */
export function Stems({ heading = true }: { heading?: boolean }) {
  const [k, setK] = useState(0);
  const c = scenarios[k]!;
  const accent = c.key === 'trap' ? 'var(--ac2)' : 'var(--ac)';

  return (
    <div className={styles.stems}>
      {heading && (
        <div className={styles.head}>
          <p className={`${styles.lab} glass label`}>{stems.label}</p>
          <a className={`${styles.write} mono glass`} href={stems.writeup.href} rel="noopener">
            {stems.writeup.text}
          </a>
        </div>
      )}

      <div className={styles.tabs} role="group" aria-label="Scenario">
        {scenarios.map((s, i) => (
          <button
            key={s.key}
            type="button"
            className={styles.tb}
            aria-pressed={i === k}
            onClick={() => {
              setK(i);
              pulse();
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className={styles.nodes} aria-hidden="true">
        {nodes.map((n, i) => {
          const on = c.on.includes(i);
          const hot = c.hot.includes(i);
          const last = i === nodes.length - 1;
          return (
            <div key={n.kind} className={styles.nodewrap}>
              <div
                className={`${styles.nd} glass`}
                style={{
                  borderColor: hot ? accent : on ? 'var(--fg)' : 'var(--line)',
                  opacity: on ? 1 : 0.35,
                  boxShadow: hot ? `0 0 30px ${accent}` : 'none',
                  transform: hot ? 'translateZ(40px) rotateY(-6deg)' : 'none',
                }}
              >
                <div className={styles.a}>{n.kind}</div>
                <div className={styles.b}>{n.name}</div>
                <div className={styles.c}>{n.sub}</div>
              </div>
              {!last && <div className={styles.wire} style={{ opacity: on && c.on.includes(i + 1) ? 1 : 0.15 }} />}
            </div>
          );
        })}
      </div>

      <div className={styles.two}>
        <div className={`${styles.info} glass`} aria-live="polite">
          <p className={styles.tag}>{c.tag}</p>
          <h4 className={styles.title}>{c.title}</h4>
          <ol className={styles.steps}>
            {c.steps.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          <p className="sr-only">{nodes.filter((_, i) => c.on.includes(i)).map((n) => n.name).join(' · ')}</p>
        </div>
        <div className={`${styles.numbox} glass`}>
          <p className={`${styles.nl} label`}>{stems.numbersLabel}</p>
          <dl className={styles.nums}>
            {numbers.map((n) => (
              <div key={n.k} className={styles.r}>
                <dt>{n.k}</dt>
                <dd>{n.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
