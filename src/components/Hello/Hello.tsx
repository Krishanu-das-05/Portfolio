import Link from 'next/link';
import { site, type Section as SectionData } from '@/content/site';
import { PathLine } from '../PathLine/PathLine';
import { Section } from '../Section/Section';
import { LedWall } from './LedWall';
import styles from './Hello.module.css';

/** Unnumbered "say hi" (reference site): heading, path with roles, LED wall, email, links, résumé. */
export function Hello({ data }: { data: SectionData }) {
  return (
    <Section data={data} className={styles.hello}>
      <PathLine />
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
