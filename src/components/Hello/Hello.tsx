import { path } from '@/content/path';
import { site, type Section as SectionData } from '@/content/site';
import { Glass } from '../Glass/Glass';
import { Section } from '../Section/Section';
import { LedWall } from './LedWall';
import styles from './Hello.module.css';

export function Hello({ data }: { data: SectionData }) {
  return (
    <Section data={data}>
      <Glass as="ol" className={`${styles.path} label`} aria-label="Path">
        {path.map((p) => (
          <li key={p.where}>
            {p.where}
            {p.when && <span className={styles.when}> {p.when}</span>}
          </li>
        ))}
      </Glass>
      <LedWall words={site.wall} />
      <Glass className={styles.end}>
        <a className={styles.email} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <ul className={`${styles.links} label`}>
          {site.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} rel="me noopener" target="_blank">
                {l.short}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Glass>
    </Section>
  );
}
