import { Fragment } from 'react';
import { helloPath } from '@/content/path';
import { site, type Section as SectionData } from '@/content/site';
import { Section } from '../Section/Section';
import { LedWall } from './LedWall';
import styles from './Hello.module.css';

/** Unnumbered "say hi" (design/prototypes/Method.dc.html). */
export function Hello({ data }: { data: SectionData }) {
  return (
    <Section data={data} className={styles.hello}>
      <p className={`${styles.path} mono diff`}>{helloPath}</p>
      <LedWall words={site.wall} />
      <a className={`${styles.email} diff`} href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <p className={`${styles.links} mono`}>
        {site.links.map((l, i) => (
          <Fragment key={l.href}>
            {i > 0 && <span className="diff"> · </span>}
            <a className="diff" href={l.href} rel="me noopener">
              {l.label}
            </a>
          </Fragment>
        ))}
      </p>
    </Section>
  );
}
