import type { Metadata } from 'next';
import Link from 'next/link';
import { ResumeBody, resumeStyles as styles } from '@/components/ResumeBody/ResumeBody';
import { meta, resume } from '@/content/portfolio';
import { PrintButton } from './PrintButton';

export const metadata: Metadata = { title: `Résumé · ${meta.title}`, description: resume.headline };

/** Résumé mode: one page on paper, no shader, print-ready. Mirrors Krishanu_Das_Resume_Web.pdf. */
export default function ResumePage() {
  return (
    <main className={styles.page}>
      <article className={styles.paper}>
        <div className={`${styles.bar} ${styles.noprint}`}>
          <Link href="/" className={styles.back}>
            {resume.back}
          </Link>
          <a className={styles.back} href={resume.pdf.href} download>
            {resume.pdf.label}
          </a>
        </div>
        <ResumeBody />
        <PrintButton className={`${styles.print} ${styles.noprint}`} label={resume.print} />
      </article>
    </main>
  );
}
