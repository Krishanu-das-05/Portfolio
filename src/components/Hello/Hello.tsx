import Link from 'next/link';
import { site, type Section as SectionData } from '@/content/site';
import { Section } from '../Section/Section';
import { LedWall } from './LedWall';
import styles from './Hello.module.css';

/** Unnumbered "say hi" (reference site): heading, LED wall, email, links, résumé. The path line lives in the hero only. */
export function Hello({ data }: { data: SectionData }) {
  return (
    <Section data={data} className={styles.hello}>
      <LedWall words={site.wall} />
      <a className={`${styles.mail} glass`} href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <div className={styles.links} data-avoid-np>
        {site.links.map((l) => (
          <a key={l.href} className={`${styles.tb} glass`} href={l.href} rel="me noopener">
            {l.label}
          </a>
        ))}
        <Link className={`${styles.tb} glass`} href="/resume">
          {site.hello.resume}
        </Link>
      </div>
    </Section>
  );
}
