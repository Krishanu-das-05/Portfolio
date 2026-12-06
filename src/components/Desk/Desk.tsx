'use client';

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { cites, projects, rules } from '@/content/rules';
import { pulse } from '@/gl/bus';
import { play, wake } from '@/lib/audio';
import styles from './Desk.module.css';

const OFF_KNOB = '#C9C6D2';

/**
 * The principle desk (design/prototypes/Desk.dc.html, behaviour from site.src.html).
 * Five channel strips; SOLO lifts the fader, lights the rule's column in THE MIX,
 * slides the evidence in and recolours the tunnel. Arrow keys move between rules.
 */
export function Desk() {
  const [sel, setSel] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = rules[sel]!;

  const solo = (i: number) => {
    const r = rules[i]!;
    setSel(i);
    wake();
    play('chord', r.chord);
    pulse(r.hue);
  };

  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const i = (sel + d + rules.length) % rules.length;
    solo(i);
    btns.current[i]?.focus();
  };

  const tilt = (e: PointerEvent) => {
    const s = stage.current;
    if (!s) return;
    const b = s.getBoundingClientRect();
    s.style.setProperty('--tx', ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
    s.style.setProperty('--ty', ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
  };

  return (
    <div className={styles.wrap}>
      <div ref={stage} className={styles.left} onPointerMove={tilt}>
        <div className={styles.stage3d}>
          <div className={styles.desk} role="group" aria-label="Five rules, one fader each" onKeyDown={onKey}>
            {rules.map((r, i) => {
              const on = i === sel;
              return (
                <div
                  key={r.id}
                  className={styles.strip}
                  data-on={on || undefined}
                  style={{ '--c': r.color, '--lvl': on ? '160px' : `${40 + i * 13}px`, '--d': `${(-i * 0.13).toFixed(2)}s` } as CSSProperties}
                >
                  <span className={styles.n}>{r.id}</span>
                  <div className={styles.fader} aria-hidden="true">
                    <span className={styles.rail} />
                    <span className={styles.vu} />
                    <span className={styles.knob} style={{ background: on ? r.color : OFF_KNOB }} />
                  </div>
                  <button
                    ref={(el) => {
                      btns.current[i] = el;
                    }}
                    type="button"
                    className={styles.solo}
                    aria-pressed={on}
                    aria-label={`Solo principle: ${r.title}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => solo(i)}
                  >
                    <span className={styles.mobileTitle}>{r.id} · </span>
                    {on ? 'SOLO' : r.short}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        <table className={`${styles.mix} glass`}>
          <thead>
            <tr>
              <th scope="col">THE MIX</th>
              {rules.map((r) => (
                <th key={r.id} scope="col" className="rc" style={{ '--c': r.color } as CSSProperties}>
                  {r.id}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p}>
                <th scope="row">{p.toLowerCase()}</th>
                {rules.map((r, i) => {
                  const has = cites(r, p);
                  const lit = has && i === sel;
                  return (
                    <td key={r.id}>
                      <span
                        className={styles.dot}
                        style={{
                          background: has ? (lit ? r.color : 'var(--dot-on)') : 'var(--dot-off)',
                          boxShadow: lit ? `0 0 14px ${r.color}` : 'none',
                          transform: `scale(${lit ? 1.35 : has ? 1 : 0.55})`,
                        }}
                      />
                      {has && <span className="sr-only">cited</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`${styles.info} glass`} aria-live="polite" style={{ '--c': cur.color } as CSSProperties}>
        <p className={`${styles.rlab} rc`}>
          {cur.id} · SOLOED · EVIDENCE ACROSS THE WORK
        </p>
        <h3 className={styles.title}>{cur.title}</h3>
        <p className={styles.why}>{cur.why}</p>
        <ul key={cur.id} className={styles.evs}>
          {cur.evidence.map((e, j) => (
            <li key={j} className={`${styles.ev} glass`} style={{ animationDelay: `${j * 70}ms` }}>
              <span className={`${styles.p} rc`}>
                {e.project}
              </span>
              <span className={styles.t}>{e.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
