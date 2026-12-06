'use client';

import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { drumPads, pads, releases } from '@/content/releases';
import { useSound } from '@/lib/audio';
import { hitPad, usePads } from '@/lib/pads';
import styles from './Pads.module.css';

const hsl = (h: number, l: number) => `hsl(${Math.round(h * 360)} 95% ${l}%)`;

/**
 * 03 · Releases (design/prototypes/Pads.dc.html, behaviour from site.src.html): a 4 × 4
 * controller tilted in 3D. The top eight pads play a release's chord, recolour the tunnel and
 * open its notes; the bottom eight are drums and FX.
 */
export function Pads() {
  const { sel, lit, hits } = usePads();
  const on = useSound();
  const stage = useRef<HTMLDivElement>(null);
  const c = releases[sel]!;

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
        <div className={styles.stage}>
          <div className={styles.box}>
            <div className={styles.hd} aria-hidden="true">
              <span>{pads.head}</span>
              <span>{hits ? (on ? pads.soundOn : pads.soundOff) : pads.idle}</span>
            </div>
            <div className={styles.grid} role="group" aria-label={pads.groupLabel}>
              {releases.map((w, i) => {
                const isLit = i === lit;
                const isSel = i === sel;
                return (
                  <button
                    key={w.cat}
                    type="button"
                    className={styles.pad}
                    aria-pressed={isSel}
                    aria-label={`${pads.play} ${w.name}`}
                    onClick={() => hitPad(i)}
                    style={{
                      background: hsl(w.hue, isLit ? 70 : isSel ? 58 : 42),
                      boxShadow: `0 8px 0 ${hsl(w.hue, 18)}, 0 0 ${isLit ? 60 : isSel ? 26 : 0}px ${hsl(w.hue, 55)}`,
                      transform: `translateZ(${isLit ? -8 : 0}px)`,
                    }}
                  >
                    <span>{w.cat}</span>
                    <span>{w.name}</span>
                  </button>
                );
              })}
              {drumPads.map((d, j) => {
                const i = releases.length + j;
                const isLit = i === lit;
                return (
                  <button
                    key={d.kind}
                    type="button"
                    className={`${styles.pad} ${styles.drum}`}
                    aria-label={`${pads.play} ${d.label}`}
                    onClick={() => hitPad(i)}
                    style={
                      {
                        background: isLit ? '#fff' : '#2A2A31',
                        color: isLit ? '#0A0A0C' : '#C9C6D2',
                        boxShadow: `0 8px 0 #0C0C0F, 0 0 ${isLit ? 50 : 0}px #fff`,
                        transform: `translateZ(${isLit ? -8 : 0}px)`,
                      } as CSSProperties
                    }
                  >
                    <span>{j < 4 ? pads.drum : pads.fx}</span>
                    <span>{d.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <p className={styles.kb}>{pads.keys}</p>
      </div>

      <div className={`${styles.rel} glass`} aria-live="polite">
        <p className={styles.rlab}>
          {c.cat} · {c.when}
        </p>
        <h3 className={styles.rn}>
          {c.name} <span>({c.paren})</span>
        </h3>
        <p className={styles.desc}>{c.desc}</p>
        <pre className={styles.art} aria-hidden="true">
          {c.diagram}
        </pre>
        <ul className={styles.nl}>
          {c.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <div className={styles.stack}>
          <span>{c.stack}</span>
          {c.href && <a href={c.href}>{pads.link}</a>}
        </div>
      </div>
    </div>
  );
}
