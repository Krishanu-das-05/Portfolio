import type { CSSProperties } from 'react';
import { path } from '@/content/path';
import { rules } from '@/content/rules';
import { site } from '@/content/site';
import { Glass } from '../Glass/Glass';
import { SplitHeading } from '../SplitHeading/SplitHeading';
import styles from './Hero.module.css';

/** The hero's text layer, painted first. The canvas lives in the Stage. */
export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-name">
      <p className={`${styles.hint} mono`} aria-hidden="true">
        <span className={styles.move}>{site.hint.move}</span>
        <span className={styles.hold}>{site.hint.hold}</span>
        <span className={styles.formed}>{site.hint.formed}</span>
      </p>
      <Glass as="p" className={styles.tag}>
        {site.tag}
      </Glass>
      <SplitHeading as="h1" id="hero-name" text={site.name} className={styles.big} />
      <Glass as="p" className={styles.lede}>
        {site.lede}
      </Glass>
      <ul className={`${styles.five} mono`} aria-label="The five rules">
        {site.five.map((w, i) => (
          <li key={w} style={{ '--c': rules[i]?.color } as CSSProperties}>
            {w}
          </li>
        ))}
      </ul>
      <Glass as="p" className={`${styles.path} mono`}>
        {path.map((s, i) => (
          <span key={s.where}>
            {i > 0 && ' · '}
            <b>{s.where}</b>
            {s.when && ` ${s.when}`}
            {s.what && ` ${s.what}`}
          </span>
        ))}
      </Glass>
    </section>
  );
}
