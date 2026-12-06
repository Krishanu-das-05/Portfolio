import type { ReactNode } from 'react';
import type { Section as SectionData } from '@/content/site';
import { Glass } from '../Glass/Glass';
import { SplitHeading } from '../SplitHeading/SplitHeading';
import styles from './Section.module.css';

/** Label, heading, lede, then the interactive piece (FLOW.md §1). */
export function Section({ data, children, className = '' }: { data: SectionData; children?: ReactNode; className?: string }) {
  const hid = `${data.id}-h`;
  const lid = `${data.id}-l`;
  return (
    <section id={data.id} className={`${styles.section} ${className}`} aria-labelledby={data.heading ? hid : lid}>
      {data.label && (
        <Glass as="p" id={lid} className={`label ${styles.chip}`}>
          {data.label}
        </Glass>
      )}
      {data.heading && <SplitHeading id={hid} text={data.heading} className={`diff ${styles.heading}`} />}
      {data.lede && (
        <Glass as="p" className={styles.lede}>
          {data.lede}
        </Glass>
      )}
      {children}
    </section>
  );
}
