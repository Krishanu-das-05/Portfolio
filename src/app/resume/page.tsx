import type { Metadata } from 'next';
import Link from 'next/link';
import { resume } from '@/content/resume';
import { site } from '@/content/site';
import { PrintButton } from './PrintButton';
import styles from './resume.module.css';

export const metadata: Metadata = { title: `${resume.name} · ${site.resumeLabel}` };

/** Résumé mode (design/prototypes/Resume.dc.html): one page on paper, no shader, print-ready. */
export default function ResumePage() {
  const h = resume.headings;
  return (
    <main className={styles.page}>
      <article className={styles.paper}>
        <Link href="/" className={`${styles.back} ${styles.noprint}`}>
          {resume.back}
        </Link>
        <header className={styles.top}>
          <div>
            <h1 className={styles.name}>{resume.name}</h1>
            <p className={styles.role}>{resume.role}</p>
          </div>
          <p className={styles.contacts}>
            {resume.contacts.map((c) => (
              <a key={c.href} href={c.href}>
                {c.label}
              </a>
            ))}
          </p>
        </header>

        <h2 className={styles.h}>{h.experience}</h2>
        {resume.experience.map((x) => (
          <section key={x.org}>
            <div className={styles.row}>
              <b>{x.org}</b>
              <span className={styles.when}>{x.when}</span>
            </div>
            <p className={styles.roles}>{x.roles}</p>
            <ul className={styles.list}>
              {x.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
        ))}

        <h2 className={styles.h}>{h.projects}</h2>
        <ul className={styles.list}>
          {resume.projects.map((parts, i) => (
            <li key={i}>
              {parts.map((p, j) => (
                <span key={j}>
                  {p.b && <b>{p.b}</b>}
                  {p.t}
                </span>
              ))}
            </li>
          ))}
        </ul>

        <h2 className={styles.h}>{h.writing}</h2>
        <ul className={styles.list}>
          {resume.writing.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>

        <h2 className={styles.h}>{h.skills}</h2>
        <p className={styles.p}>{resume.skills}</p>
        <p className={styles.p}>{resume.education}</p>

        <PrintButton className={`${styles.print} ${styles.noprint}`} label={resume.print} />
      </article>
    </main>
  );
}
