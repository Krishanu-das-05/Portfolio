import Link from 'next/link';
import { enabledSections, features, site } from '@/content/site';
import { ModeSwitch } from '../ModeSwitch/ModeSwitch';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <a href="/#top" className={`${styles.pill} ${styles.logo} glass`}>
        krishanu <span className={styles.paren}>(real data)</span>
      </a>
      <nav aria-label="Sections" className={`${styles.pill} ${styles.nav} glass`}>
        <ul>
          {enabledSections
            .filter((s) => s.nav)
            .map((s) => (
              <li key={s.id}>
                <a href={`/#${s.id}`}>{s.nav}</a>
              </li>
            ))}
        </ul>
      </nav>
      <div className={styles.right}>
        <div className={`${styles.pill} glass`}>
          <ModeSwitch />
        </div>
        {features.resume && (
          <Link href="/resume" className={`${styles.pill} ${styles.resume}`}>
            {site.resumeLabel}
          </Link>
        )}
      </div>
    </header>
  );
}
