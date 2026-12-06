'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { cites, projects, rules } from '@/content/rules';
import { pulse } from '@/gl/bus';
import { play, wake } from '@/lib/audio';
import { clamp, useReducedMotion } from '@/lib/motion';
import styles from './Desk.module.css';

const OFF_KNOB = '#C9C6D2';
/** Knob travel on the 200 px rail: soloed sits at 160 px, the rest at 40 + i·13 px (Desk.dc.html). */
const TOP_PX = 160;
const level = (i: number, on: boolean) => (on ? 1 : (40 + i * 13) / TOP_PX);
/** Evidence and grid stagger: the last of four lands as the 0.7 s knob travel ends. */
const stagger = (k: number) => `${(0.18 + k * 0.14).toFixed(2)}s`;
/** First time the desk scrolls into view, solo P1 → P5 once, this long each. */
const DEMO_MS = 2200;
/** Dragging a knob past this share of the rail solos its rule. */
const DRAG_SOLO = 0.6;

type Drag = { i: number; p: number; pointer: number };

/**
 * The principle desk (design/prototypes/Desk.dc.html, behaviour from site.src.html).
 * SOLO slides the knob up its rail; while it travels the panel refills (label and title
 * first, then the evidence cards one by one) and the rule's dots light on the same stagger.
 */
export function Desk() {
  const reduced = useReducedMotion();
  const [sel, setSel] = useState(0);
  const [run, setRun] = useState(0);
  const [drag, setDrag] = useState<Drag | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const demo = useRef<{ timers: ReturnType<typeof setTimeout>[]; stop: () => void } | null>(null);
  const cur = rules[sel]!;

  const solo = (i: number, user = true) => {
    const r = rules[i]!;
    if (user) {
      demo.current?.stop();
      wake();
      play('chord', r.chord);
    }
    setSel(i);
    setRun((n) => n + 1);
    pulse(r.hue);
  };

  // Auto-play P1 → P5 once on first scroll into view; any click or key press stops it.
  useEffect(() => {
    const el = wrap.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting || demo.current) return;
        io.disconnect();
        const timers = rules.map((_, i) => setTimeout(() => solo(i, false), i * DEMO_MS));
        const stop = () => {
          timers.forEach(clearTimeout);
          document.removeEventListener('pointerdown', stop, true);
          document.removeEventListener('keydown', stop, true);
        };
        demo.current = { timers, stop };
        document.addEventListener('pointerdown', stop, true);
        document.addEventListener('keydown', stop, true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      demo.current?.stop();
    };
    // solo only touches refs and state setters, so it is safe to leave out of the deps.
  }, [reduced]);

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

  // Optional knob drag: vertical on the desk, horizontal in the phone list.
  const dragP = (e: PointerEvent, rail: HTMLElement) => {
    const b = rail.getBoundingClientRect();
    return b.width > b.height ? clamp((e.clientX - b.left) / b.width) : clamp((b.bottom - e.clientY) / (b.height * (TOP_PX / 200)));
  };
  const onKnobDown = (i: number) => (e: PointerEvent<HTMLSpanElement>) => {
    const rail = e.currentTarget.parentElement;
    if (!rail) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    demo.current?.stop();
    setDrag({ i, p: dragP(e, rail), pointer: e.pointerId });
  };
  const onKnobMove = (e: PointerEvent<HTMLSpanElement>) => {
    const rail = e.currentTarget.parentElement;
    if (!drag || !rail || drag.pointer !== e.pointerId) return;
    const p = dragP(e, rail);
    setDrag({ ...drag, p });
    if (p >= DRAG_SOLO && drag.i !== sel) solo(drag.i);
  };
  const onKnobUp = () => setDrag(null);

  let litK = 0;
  return (
    <div ref={wrap} className={styles.wrap} data-reduced={reduced || undefined}>
      <div ref={stage} className={styles.left} onPointerMove={tilt}>
        <div className={styles.stage3d}>
          <div className={styles.desk} role="group" aria-label="Five rules, one fader each" onKeyDown={onKey}>
            {rules.map((r, i) => {
              const on = i === sel;
              const dragging = drag?.i === i;
              return (
                <div
                  key={r.id}
                  className={styles.strip}
                  data-on={on || undefined}
                  style={{ '--c': r.color, '--d': `${(-i * 0.13).toFixed(2)}s` } as CSSProperties}
                >
                  <span className={styles.n}>{r.id}</span>
                  <div className={styles.fader} aria-hidden="true">
                    <span className={styles.rail} />
                    <span className={styles.vu} />
                    <span
                      className={styles.knob}
                      data-drag={dragging || undefined}
                      onPointerDown={onKnobDown(i)}
                      onPointerMove={onKnobMove}
                      onPointerUp={onKnobUp}
                      onPointerCancel={onKnobUp}
                      style={{ '--p': dragging ? drag.p : level(i, on), background: on ? r.color : OFF_KNOB } as CSSProperties}
                    />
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
        <table className={`${styles.mix} glass`} data-avoid-np>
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
                          transitionDelay: lit ? stagger(litK++) : '0s',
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
        <div key={run} className={styles.panel}>
          <p className={`${styles.rlab} ${styles.fade} rc`}>{cur.id} · SOLOED · EVIDENCE ACROSS THE WORK</p>
          <h3 className={`${styles.title} ${styles.fade}`}>{cur.title}</h3>
          <p className={`${styles.why} ${styles.fade}`}>{cur.why}</p>
          <ul className={styles.evs}>
            {cur.evidence.map((e, j) => (
              <li key={j} className={`${styles.ev} glass`} style={{ '--j': j } as CSSProperties}>
                <span className={`${styles.p} rc`}>{e.project}</span>
                <span className={styles.t}>{e.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
