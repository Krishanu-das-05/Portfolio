import Link from 'next/link';
import { enabledSections, features, site } from '@/content/site';
import { ModeSwitch } from '../ModeSwitch/ModeSwitch';
import { SoundToggle } from '../SoundToggle/SoundToggle';
import { Terminal, TerminalButton } from '../Terminal/Terminal';
import styles from './Header.module.css';

/** One full-width bar with its own backdrop, so content never collides with it (reference nav). */
export function Header() {
  return (
    <>
      <nav aria-label="Primary" className={styles.nav}>
        <a href="/#top" className={styles.brand}>
          krishanu <span>(real data)</span>
        </a>
        {enabledSections
          .filter((s) => s.nav)
          .map((s) => (
            <a key={s.id} className={styles.l} href={`/#${s.id}`}>
              {s.nav}
            </a>
          ))}
        <ModeSwitch />
        <SoundToggle className={styles.pill} />
        {features.resume && (
          <Link href="/resume" className={styles.pill}>
            {site.resumeLabel}
          </Link>
        )}
        <TerminalButton className={styles.pill} />
      </nav>
      <Terminal />
    </>
  );
}
