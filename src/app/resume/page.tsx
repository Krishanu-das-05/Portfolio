import type { Metadata } from 'next';
import Link from 'next/link';
import { resume, type Part } from '@/content/resume';
import { PrintButton } from './PrintButton';
import styles from './resume.module.css';

export const metadata: Metadata = { title: `${resume.name} · Résumé`, description: resume.headline };

const Parts = ({ parts }: { parts: Part[] }) => (
  <>
    {parts.map((p, j) => (
      <span key={j}>
        {p.b && <b>{p.b}</b>}
        {p.t}
      </span>
    ))}
  </>
);

/** Résumé mode: one page on paper, no shader, print-ready. Mirrors Krishanu_Das_Resume_Web.pdf. */
export default function ResumePage() {
  const h = resume.headings;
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
        <header className={styles.top}>
          <div>
            <h1 className={styles.name}>{resume.name}</h1>
            <p className={styles.role}>{resume.headline}</p>
            <p className={styles.where}>{resume.location}</p>
          </div>
          <p className={styles.contacts}>
            {resume.contacts.map((c) => (
              <a key={c.href} href={c.href}>
                {c.label}
              </a>
            ))}
          </p>
        </header>

        <h2 className={styles.h}>{h.summary}</h2>
        <p className={styles.p}>{resume.summary}</p>

        <h2 className={styles.h}>{h.experience}</h2>
        {resume.experience.map((x) => (
          <section key={x.org}>
            <div className={styles.row}>
              <b>{x.org}</b>
              <span className={styles.when}>
                {x.where} | {x.when}
              </span>
            </div>
            {x.roles.map((r) => (
              <div key={r.title} className={styles.role2}>
                <span>{r.title}</span>
                <span className={styles.when}>{r.when}</span>
              </div>
            ))}
            <p className={styles.proj}>{x.project}</p>
            <ul className={styles.list}>
              {x.bullets.map((b, i) => (
                <li key={i}>
                  <Parts parts={b} />
                </li>
              ))}
            </ul>
            <p className={styles.proj}>{x.earlierTitle}</p>
            <ul className={styles.list}>
              {x.earlier.map((b, i) => (
                <li key={i}>
                  <Parts parts={b} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        <h2 className={styles.h}>{h.projects}</h2>
        {resume.projects.map((p) => (
          <div key={p.name} className={styles.project}>
            <div className={styles.row}>
              <b>{p.name}</b>
              <span className={styles.when}>
                {p.links.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ' | '}
                    <a href={l.href}>{l.label}</a>
                  </span>
                ))}
              </span>
            </div>
            <p className={styles.p}>{p.text}</p>
          </div>
        ))}

        <h2 className={styles.h}>{h.skills}</h2>
        {resume.skills.map((s) => (
          <p key={s.b} className={styles.p}>
            <b>{s.b}: </b>
            {s.t}
          </p>
        ))}

        <h2 className={styles.h}>{h.education}</h2>
        <div className={styles.row}>
          <b>{resume.education.school}</b>
          <span className={styles.when}>{resume.education.where}</span>
        </div>
        <div className={styles.role2}>
          <span>{resume.education.degree}</span>
          <span className={styles.when}>{resume.education.when}</span>
        </div>

        <PrintButton className={`${styles.print} ${styles.noprint}`} label={resume.print} />
      </article>
    </main>
  );
}
