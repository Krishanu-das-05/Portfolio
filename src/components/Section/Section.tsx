import type { ReactNode } from 'react';
import type { Section as SectionData } from '@/content/site';
import { Glass } from '../Glass/Glass';
import { SplitHeading } from '../SplitHeading/SplitHeading';
import styles from './Section.module.css';

export function Section({ data, children }: { data: SectionData; children?: ReactNode }) {
  const hid = `${data.id}-h`;
  return (
    <section id={data.id} className={styles.section} aria-labelledby={data.heading ? hid : `${data.id}-l`}>
      <Glass as="p" id={`${data.id}-l`} className={`label ${styles.chip}`}>
        {data.num} · {data.label}
      </Glass>
      {data.heading && <SplitHeading id={hid} text={data.heading} className={`diff ${styles.heading}`} />}
      {children}
    </section>
  );
}
