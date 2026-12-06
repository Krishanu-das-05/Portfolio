import type { CSSProperties } from 'react';
import { rules } from '@/content/rules';
import { site } from '@/content/site';
import { Glass } from '../Glass/Glass';
import styles from './Hero.module.css';

/** 00 · Flatline. The canvas lives in the Stage; this is the text layer, painted first. */
export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-name">
      <p className={`${styles.prompt} mono diff`} aria-hidden="true">
        <span className={styles.typed}>move</span>
        <span className={styles.cursor}>▌</span> · then hold still
      </p>
      <div className={styles.bottom}>
        <Glass className={styles.card}>
          <p className={`label ${styles.cat}`}>{site.cat}</p>
          <h1 id="hero-name" className={styles.name}>
            {site.name}
          </h1>
          <p className={`label ${styles.role}`}>
            {site.role} · {site.city}
          </p>
          <p className={styles.thesis}>{site.thesis}</p>
        </Glass>
        <Glass as="ol" className={`${styles.rules} mono`} aria-label="The five rules">
          {rules.map((r, n) => (
            <li key={r.id} style={{ '--c': r.color, '--n': n } as CSSProperties}>
              {r.title.toLowerCase().replace(/\.$/, '')}
            </li>
          ))}
        </Glass>
      </div>
    </section>
  );
}
