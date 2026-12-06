'use client';

import { setMode, useMode } from '@/lib/mode';
import { MODES } from '@/lib/modes';
import styles from './ModeSwitch.module.css';

export function ModeSwitch() {
  const mode = useMode();
  return (
    <div className={styles.switch} role="group" aria-label="Render mode">
      {MODES.map((m) => (
        <button key={m} type="button" className={styles.btn} aria-pressed={mode === m} onClick={() => setMode(m)}>
          {m.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
