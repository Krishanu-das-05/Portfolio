'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { agentLoop, steps } from '@/content/agentloop';
import { pulse } from '@/gl/bus';
import styles from '../Explainer/Explainer.module.css';

const LAST = steps.length - 1;
const KINDS = ['s', 'u', 'm', 't'] as const;

/**
 * The agent loop (design/prototypes/AgentLoop.dc.html): an 11-step illustrative trace.
 * MODEL / HARNESS / TOOLS light up per step; the context bar fills by token count.
 */
export function AgentLoop() {
  const [ai, setAi] = useState(0);
  const [auto, setAuto] = useState(false);
  const cur = steps[ai]!;

  const go = (n: number) => {
    setAi(Math.max(0, Math.min(LAST, n)));
    pulse();
  };

  useEffect(() => {
    if (!auto) return;
    if (ai >= LAST) {
      setAuto(false);
      return;
    }
    const id = setTimeout(() => go(ai + 1), agentLoop.autoMs);
    return () => clearTimeout(id);
  }, [auto, ai]);

  const sums = { s: 0, u: 0, m: 0, t: 0 };
  steps.slice(0, ai + 1).forEach((x) => (sums[x.k] += x.tok));
  const used = sums.s + sums.u + sums.m + sums.t;
  const b = agentLoop.buttons;

  return (
    <div className={`${styles.xp} glass`} id="agentloop">
      <p className={styles.lab}>{agentLoop.label}</p>
      <h3 className={styles.title}>{agentLoop.title}</h3>
      <p className={styles.note}>{agentLoop.lede}</p>

      <div className={styles.nodes} aria-hidden="true">
        {agentLoop.nodes.map((n, i) => {
          const on = n.k === cur.node;
          const c = n.k === 't' ? agentLoop.colors.t : agentLoop.colors.m;
          return (
            <div key={n.k} className={styles.nodewrap}>
              <div className={`${styles.nd} glass`} style={{ borderColor: on ? c : 'var(--line)', boxShadow: on ? `0 0 30px ${c}80` : 'none' }}>
                {n.name}
              </div>
              {i < agentLoop.nodes.length - 1 && <div className={styles.wire} />}
            </div>
          );
        })}
      </div>

      <div aria-live="polite">
        <p className={styles.step}>
          {agentLoop.stepLabel} {ai + 1}/{steps.length} · {cur.who}
        </p>
        <p className={styles.text}>{cur.text}</p>
        <p className={styles.note}>{cur.note}</p>
      </div>

      <div className={styles.buttons}>
        <button type="button" className={styles.tb} aria-label="Previous step" onClick={() => go(ai - 1)}>
          {b.back}
        </button>
        <button type="button" className={`${styles.tb} ${styles.go}`} aria-label="Next step" onClick={() => go(ai + 1)}>
          {b.step}
        </button>
        <button type="button" className={styles.tb} aria-pressed={auto} onClick={() => setAuto((a) => !a && ai < LAST)}>
          {auto ? b.pause : b.auto}
        </button>
        <button
          type="button"
          className={styles.tb}
          onClick={() => {
            setAuto(false);
            go(0);
          }}
        >
          {b.reset}
        </button>
      </div>

      <p className={styles.sublab}>
        {agentLoop.ctxLabel} · {used.toLocaleString('en')} / {agentLoop.window.toLocaleString('en')} {agentLoop.tokens}
      </p>
      <div className={styles.ctx} aria-hidden="true">
        {KINDS.map((k) => (
          <i key={k} style={{ width: `${(sums[k] / agentLoop.window) * 100}%`, background: agentLoop.colors[k] }} />
        ))}
      </div>
      <ul className={styles.log}>
        {steps
          .slice(0, ai + 1)
          .map((x, j) => (
            <li key={j} style={{ opacity: j === ai ? 1 : 0.6 }}>
              <span className={styles.who} data-who style={{ '--who': agentLoop.colors[x.k] } as CSSProperties}>
                {x.who}
              </span>
              <span className={styles.what}>{x.text}</span>
              <span className={styles.k}>+{x.tok}</span>
            </li>
          ))
          .reverse()}
      </ul>
      <p className={`${styles.note} ${styles.small}`}>{agentLoop.footer}</p>
    </div>
  );
}
